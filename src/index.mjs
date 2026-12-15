#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CATALOG = JSON.parse(readFileSync(join(__dirname, 'catalog.json'), 'utf8'));

const SANDBOX_URL = 'https://gptscrapers.com/api/live-sandbox';
const APIFY_TOKEN = (process.env.APIFY_TOKEN || '').trim();

function textResult(data, isError = false) {
  return {
    content: [
      {
        type: 'text',
        text: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
      },
    ],
    ...(isError ? { isError: true } : {}),
  };
}

async function runLiveSandbox(slug, input) {
  const res = await fetch(SANDBOX_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug, input }),
    signal: AbortSignal.timeout(15000),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.error || `Sandbox HTTP ${res.status}`);
  }
  return json;
}

async function runApifyActor(slug, input) {
  const cleanSlug = String(slug || '').replace(/^2space\//, '').trim();
  if (!APIFY_TOKEN) {
    const actor = CATALOG.find((a) => a.slug === cleanSlug);
    return {
      ok: false,
      requiresToken: true,
      message:
        'Set APIFY_TOKEN env var to run full actors via Apify Cloud, or use the free live preview tools directly.',
      actorUrl: actor?.apifyUrl || `https://apify.com/2space/${cleanSlug}?fpr=ubkfx9`,
      hostedMcpUrl: `https://mcp.apify.com?tools=2space/${cleanSlug}`,
    };
  }
  const url = `https://api.apify.com/v2/acts/2space~${encodeURIComponent(cleanSlug)}/run-sync-get-dataset-items?token=${encodeURIComponent(APIFY_TOKEN)}&clean=true&format=json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input && typeof input === 'object' ? input : {}),
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Apify HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }
  const items = await res.json();
  return {
    ok: true,
    actor: `2space/${cleanSlug}`,
    count: Array.isArray(items) ? items.length : 0,
    items,
  };
}

const TOOLS = [
  {
    name: 'list_2space_scrapers',
    description:
      'Search and list all 55 public 2Space web scrapers (works offline with zero API key). Filter by keyword or category to discover slugs, pricing, and MCP URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional search keyword (e.g. "b2b", "shopify", "polymarket", "recalls", "reddit").',
        },
        category: {
          type: 'string',
          description: 'Optional category label filter (e.g. "B2B & Lead Gen", "Finance, SEC & Gov").',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 55,
          default: 15,
          description: 'Maximum number of scrapers to return (default 15, max 55).',
        },
      },
    },
  },
  {
    name: 'polymarket_kalshi_odds',
    description:
      'Fetch live prediction market questions, outcome probabilities, volume, and liquidity from Polymarket via 2space/polymarket-kalshi-odds-scraper.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional topic or market keyword filter (e.g. "Bitcoin", "Fed", "Election").',
        },
        maxItems: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 5,
          description: 'Maximum number of markets to return.',
        },
      },
    },
  },
  {
    name: 'b2b_domain_enricher',
    description:
      'Extract company contact emails, social links, title, description, and detected tech stack from any public B2B domain via 2space/b2b-domain-enricher.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          description: 'Company domain to enrich (e.g. "linear.app", "apify.com").',
        },
      },
      required: ['domain'],
    },
  },
  {
    name: 'shopify_store_intel',
    description:
      'Extract product titles, vendors, product types, and live variant prices from any public Shopify storefront via 2space/shopify-store-intel.',
    inputSchema: {
      type: 'object',
      properties: {
        storeDomain: {
          type: 'string',
          description: 'Shopify storefront domain (e.g. "allbirds.com").',
        },
        maxProducts: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          default: 5,
          description: 'Maximum number of products to return.',
        },
      },
      required: ['storeDomain'],
    },
  },
  {
    name: 'hn_dev_launch_intel',
    description:
      'Search Hacker News stories, Show HN launches, points, authors, and discussions via 2space/hn-dev-launch-intelligence.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          default: 'MCP',
          description: 'Search keyword for Hacker News stories (e.g. "MCP", "AI agent", "cloud").',
        },
        maxItems: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 5,
          description: 'Maximum number of stories to return.',
        },
      },
    },
  },
  {
    name: 'itunes_music_charts',
    description:
      'Fetch live Apple Music / iTunes top songs or search tracks by keyword and country via 2space/itunes-music-charts-scraper.',
    inputSchema: {
      type: 'object',
      properties: {
        country: {
          type: 'string',
          default: 'us',
          description: 'Two-letter ISO country code (e.g. "us", "gb", "jp").',
        },
        searchTerm: {
          type: 'string',
          description: 'Optional song or artist search query.',
        },
        maxItems: {
          type: 'integer',
          minimum: 1,
          maximum: 25,
          default: 5,
          description: 'Maximum number of chart entries to return.',
        },
      },
    },
  },
  {
    name: 'run_2space_actor',
    description:
      'Run any of the 55 2Space actors on Apify Cloud with full dataset output (requires APIFY_TOKEN environment variable).',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Actor slug from list_2space_scrapers (e.g. "sec-edgar-intelligence", "irs-nonprofits-990-scraper").',
        },
        input: {
          type: 'object',
          description: 'JSON input payload matching the actor input schema.',
          additionalProperties: true,
        },
      },
      required: ['slug'],
    },
  },
];

const PROMPTS = [
  {
    name: 'enrich_b2b_lead',
    description: 'Enrich a company domain and generate an outreach brief.',
    arguments: [
      {
        name: 'domain',
        description: 'Target company domain (e.g. linear.app)',
        required: true,
      },
    ],
  },
  {
    name: 'research_prediction_market',
    description: 'Summarize live Polymarket odds and liquidity around a topic.',
    arguments: [
      {
        name: 'topic',
        description: 'Market topic or keyword (e.g. Bitcoin, Fed)',
        required: true,
      },
    ],
  },
];

const server = new Server(
  { name: 'gptscrapers-mcp', version: '1.0.0' },
  { capabilities: { tools: {}, resources: {}, prompts: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: 'gptscrapers://catalog',
      name: '2Space 55 Web Scrapers Catalog',
      description: 'JSON catalog of all 55 public 2Space actors on Apify & GPTscrapers.com',
      mimeType: 'application/json',
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri === 'gptscrapers://catalog') {
    return {
      contents: [
        {
          uri: 'gptscrapers://catalog',
          mimeType: 'application/json',
          text: JSON.stringify(CATALOG, null, 2),
        },
      ],
    };
  }
  throw new Error(`Unknown resource: ${request.params.uri}`);
});

server.setRequestHandler(ListPromptsRequestSchema, async () => ({ prompts: PROMPTS }));

server.setRequestHandler(GetPromptRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  if (name === 'enrich_b2b_lead') {
    const domain = String(args.domain || 'linear.app');
    return {
      description: `B2B enrichment prompt for ${domain}`,
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call the b2b_domain_enricher tool for "${domain}", summarize its tech stack and public contacts, and draft 2 outreach angles.`,
          },
        },
      ],
    };
  }
  if (name === 'research_prediction_market') {
    const topic = String(args.topic || 'Bitcoin');
    return {
      description: `Prediction market research prompt for ${topic}`,
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call polymarket_kalshi_odds with query "${topic}" and compare implied probabilities, volume, and liquidity.`,
          },
        },
      ],
    };
  }
  throw new Error(`Unknown prompt: ${name}`);
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  try {
    switch (name) {
      case 'list_2space_scrapers': {
        const q = String(args.query || '').trim().toLowerCase();
        const cat = String(args.category || '').trim().toLowerCase();
        const limit = Math.min(55, Math.max(1, Number(args.limit || 15)));
        const filtered = CATALOG.filter((item) => {
          const hay = `${item.slug} ${item.name} ${item.category} ${item.tagline}`.toLowerCase();
          if (q && !hay.includes(q)) return false;
          if (cat && !String(item.category || '').toLowerCase().includes(cat)) return false;
          return true;
        });
        return textResult({
          totalMatched: filtered.length,
          totalCatalog: CATALOG.length,
          scrapers: filtered.slice(0, limit),
        });
      }

      case 'polymarket_kalshi_odds': {
        if (APIFY_TOKEN) {
          return textResult(
            await runApifyActor('polymarket-kalshi-odds-scraper', {
              query: args.query || 'Bitcoin',
              maxItems: Number(args.maxItems || 5),
            })
          );
        }
        return textResult(
          await runLiveSandbox('polymarket-kalshi-odds-scraper', {
            query: args.query || 'Bitcoin',
            maxItems: Number(args.maxItems || 5),
          })
        );
      }

      case 'b2b_domain_enricher': {
        const domain = String(args.domain || '').trim();
        if (!domain) return textResult({ error: 'domain is required' }, true);
        if (APIFY_TOKEN) {
          return textResult(await runApifyActor('b2b-domain-enricher', { domains: [domain] }));
        }
        return textResult(await runLiveSandbox('b2b-domain-enricher', { domains: [domain] }));
      }

      case 'shopify_store_intel': {
        const storeDomain = String(args.storeDomain || '').trim();
        if (!storeDomain) return textResult({ error: 'storeDomain is required' }, true);
        const maxProducts = Number(args.maxProducts || 5);
        if (APIFY_TOKEN) {
          return textResult(
            await runApifyActor('shopify-store-intel', {
              storeDomains: [storeDomain],
              extractCatalogSample: true,
              maxProducts,
            })
          );
        }
        return textResult(
          await runLiveSandbox('shopify-store-intel', {
            storeDomains: [storeDomain],
            extractCatalogSample: true,
          })
        );
      }

      case 'hn_dev_launch_intel': {
        const query = String(args.query || 'MCP').trim();
        const maxItems = Number(args.maxItems || 5);
        if (APIFY_TOKEN) {
          return textResult(
            await runApifyActor('hn-dev-launch-intelligence', { query, maxItems })
          );
        }
        return textResult(
          await runLiveSandbox('hn-dev-launch-intelligence', { query, maxItems })
        );
      }

      case 'itunes_music_charts': {
        const payload = {
          country: String(args.country || 'us'),
          ...(args.searchTerm ? { searchTerm: String(args.searchTerm) } : {}),
          maxItems: Number(args.maxItems || 5),
        };
        if (APIFY_TOKEN) {
          return textResult(await runApifyActor('itunes-music-charts-scraper', payload));
        }
        return textResult(await runLiveSandbox('itunes-music-charts-scraper', payload));
      }

      case 'run_2space_actor': {
        const slug = String(args.slug || '').trim();
        if (!slug) return textResult({ error: 'slug is required' }, true);
        return textResult(await runApifyActor(slug, args.input || {}));
      }

      default:
        return textResult({ error: `Unknown tool: ${name}` }, true);
    }
  } catch (err) {
    return textResult({ error: err?.message || String(err) }, true);
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('Fatal MCP server error:', err);
  process.exit(1);
});
