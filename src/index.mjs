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
const SLUG_SET = new Set(CATALOG.map((item) => item.slug));

const SANDBOX_URL = 'https://gptscrapers.com/api/live-sandbox';
const APIFY_TOKEN = (process.env.APIFY_TOKEN || '').trim();
const CLIENT_UA = 'GPTscrapers-MCP/1.1.0 (+https://gptscrapers.com)';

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

async function runLiveSandbox(slug, input, maxRows = 10) {
  const res = await fetch(SANDBOX_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': CLIENT_UA,
    },
    body: JSON.stringify({
      slug,
      input: input && typeof input === 'object' ? input : {},
      maxRows: Math.min(25, Math.max(1, Number(maxRows) || 10)),
    }),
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
        'Set APIFY_TOKEN env var to run full bulk actors via Apify Cloud, or call the tool directly for zero-key live previews.',
      actorUrl: actor?.apifyUrl || `https://apify.com/2space/${cleanSlug}?fpr=ubkfx9`,
      hostedMcpUrl: 'https://gptscrapers.com/mcp',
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

function buildInputFromArgs(slug, args) {
  if (args && typeof args.input === 'object' && args.input !== null) {
    return args.input;
  }
  const q = String(args?.query || '').trim();
  const urlVal = String(args?.url || '').trim();
  const domainVal = String(args?.domain || '').trim();
  const out = {};
  if (urlVal) out.url = urlVal;
  if (domainVal) {
    if (slug === 'b2b-domain-enricher') out.domains = [domainVal];
    else if (slug === 'shopify-store-intel') out.storeDomain = domainVal;
    else out.domain = domainVal;
  }
  if (q) {
    if (slug === 'b2b-domain-enricher' && !out.domains) out.domains = [q];
    else if (slug === 'shopify-store-intel' && !out.storeDomain) out.storeDomain = q;
    else if (slug === 'reddit-posts-comments-scraper') out.subreddit = q;
    else if (slug === 'tech-stack-dns-whois-mcp' && !out.domain) out.domain = q;
    else if (slug === 'sec-edgar-intelligence') out.ticker = q;
    else out.query = q;
  }
  return out;
}

const DYNAMIC_SCRAPER_TOOLS = CATALOG.map((item) => ({
  name: item.slug,
  description: `${item.name} (${item.category}): ${item.tagline}`.slice(0, 280),
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Keyword, ticker, domain, topic, or search query.' },
      domain: { type: 'string', description: 'Target public domain (for domain/store tools).' },
      url: { type: 'string', description: 'Target public https:// URL (for page/transcript tools).' },
      maxRows: { type: 'integer', minimum: 1, maximum: 25, default: 10, description: 'Max live preview rows (1-25).' },
      input: { type: 'object', description: 'Optional raw actor input JSON override.' },
    },
  },
}));

const TOOLS = [
  {
    name: 'list_2space_scrapers',
    description:
      'Search and list all 55 live 2Space web scrapers (works offline with zero API key).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Optional keyword filter.' },
        category: { type: 'string', description: 'Optional category filter.' },
        limit: { type: 'integer', minimum: 1, maximum: 55, default: 20 },
      },
    },
  },
  ...DYNAMIC_SCRAPER_TOOLS,
  {
    name: 'run_2space_actor',
    description:
      'Run a full bulk dataset crawl for any 2Space Apify actor (requires APIFY_TOKEN env var).',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Actor slug (e.g. b2b-domain-enricher).' },
        input: { type: 'object', description: 'Actor input payload.' },
      },
      required: ['slug'],
    },
  },
];

const PROMPTS = [
  {
    name: 'enrich_b2b_lead',
    description: 'Enrich a company domain with public emails, phone numbers, and tech stack.',
    arguments: [{ name: 'domain', description: 'Target company domain (e.g. linear.app)', required: true }],
  },
  {
    name: 'research_sec_filings',
    description: 'Inspect recent SEC EDGAR filings for a public company ticker.',
    arguments: [{ name: 'ticker', description: 'Ticker symbol (e.g. NVDA, AAPL)', required: true }],
  },
];

const server = new Server(
  { name: 'gptscrapers-mcp', version: '1.1.0' },
  { capabilities: { tools: {}, resources: {}, prompts: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: 'gptscrapers://catalog',
      name: '2Space 55 Live Web Scrapers Catalog',
      description: 'JSON catalog of all 55 live 2Space scrapers.',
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
            text: `Call b2b-domain-enricher with domain "${domain}" and summarize its public contacts and tech stack.`,
          },
        },
      ],
    };
  }
  if (name === 'research_sec_filings') {
    const ticker = String(args.ticker || 'NVDA');
    return {
      description: `SEC filings lookup for ${ticker}`,
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call sec-edgar-intelligence with query "${ticker}" and summarize the latest filings.`,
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
    if (name === 'list_2space_scrapers') {
      const q = String(args.query || '').trim().toLowerCase();
      const cat = String(args.category || '').trim().toLowerCase();
      const limit = Math.min(55, Math.max(1, Number(args.limit || 20)));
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

    if (name === 'run_2space_actor') {
      const slug = String(args.slug || '').trim();
      if (!slug) return textResult({ error: 'slug is required' }, true);
      return textResult(await runApifyActor(slug, args.input || {}));
    }

    if (SLUG_SET.has(name)) {
      const input = buildInputFromArgs(name, args);
      if (APIFY_TOKEN && Number(args.maxRows || 0) > 25) {
        return textResult(await runApifyActor(name, input));
      }
      return textResult(await runLiveSandbox(name, input, args.maxRows || 10));
    }

    return textResult({ error: `Unknown tool: ${name}` }, true);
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