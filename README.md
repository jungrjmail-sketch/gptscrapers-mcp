# 2Space GPTscrapers MCP Server (55 Live Web Scrapers · Zero Signup)

[![2Space GPTscrapers MCP Badge](https://gptscrapers.com/api/badge?tool=b2b-domain-enricher)](https://gptscrapers.com/)
[![Zero-Signup Remote MCP](https://gptscrapers.com/api/badge?tool=sec-edgar-intelligence)](https://gptscrapers.com/mcp)

Connect **55 live web scrapers** directly to **Claude, ChatGPT, Cursor, VS Code, Windsurf, and n8n** — **zero API key required** for instant live previews (up to 25 rows/call), or run full bulk crawls on Apify Cloud (`$5/mo` free credit).

- **All-In-One Live Workspace:** [https://gptscrapers.com/](https://gptscrapers.com/)
- **Zero-Signup Remote MCP Endpoint:** `https://gptscrapers.com/mcp`
- **Direct Single-File Download:** [https://gptscrapers.com/api/download-mcp?target=mjs](https://gptscrapers.com/api/download-mcp?target=mjs)

---

## Option 1 — Zero Install, Zero Signup (Recommended)

```bash
claude mcp add gptscrapers https://gptscrapers.com/mcp -t http
```

Or drop this into Claude Desktop / Cursor / VS Code `mcp.json`:

```json
{
  "mcpServers": {
    "gptscrapers": {
      "url": "https://gptscrapers.com/mcp"
    }
  }
}
```

## Option 2 — Local `npx` Stdio MCP Server (All 57 Tools)

```bash
npx -y gptscrapers-mcp
```

Starts immediately with **no required API key**. Every one of the 55 scrapers fetches live realtime data via `https://gptscrapers.com/api/live-sandbox`; set optional `APIFY_TOKEN` to run full 10,000+ row datasets on Apify Cloud via `run_2space_actor`.

## Option 3 — Apify Cloud MCP (100k+ Row Bulk Jobs)

```bash
claude mcp add twospace-apify "https://mcp.apify.com?tools=actors,2space/b2b-domain-enricher,2space/shopify-store-intel,2space/sec-edgar-intelligence,2space/polymarket-kalshi-odds-scraper" -t http
```

---

## Included Tool Categories (55 Live Scrapers)

- **B2B & Lead Gen:** B2B emails & tech stack, ATS careers (Greenhouse/Lever), GitHub repo maintainers, Apple Podcasts RSS, GLEIF LEI registry, IRS 990 nonprofits, remote jobs
- **Finance, SEC & Gov:** SEC EDGAR filings, USAspending awards, Grants.gov, Federal Register, Forex ECB rates, World Bank macro, DeFiLlama TVL, Polymarket/Kalshi odds, Crypto DEX
- **Developer & AI:** Hugging Face models, Docker Hub, Stack Overflow, OSV/CVE advisories, npm/PyPI, Rust Crates.io, GitLab repos, Dev.to, DNS/WHOIS/SSL, JSON-LD SEO, llms.txt Markdown, universal web extractor
- **E-Commerce & Apps:** Shopify stores, SaaS pricing pages, WordPress/WooCommerce, Apple App Store, iTunes charts, Steam store, Modrinth mods, OpenFoodFacts barcodes
- **Research, Bio & Media:** PubMed / Europe PMC, ClinicalTrials.gov, OpenAlex/arXiv, openFDA recalls, NHTSA vehicle recalls, USGS earthquakes, NASA media, Wikipedia & pageviews, Open Library, weather, Bluesky, YouTube transcripts, Google News, Hacker News, TVMaze, Wayback Machine

Browse every scraper and pricing interactively on [https://gptscrapers.com/](https://gptscrapers.com/) or in [`docs/TOOLS_DIRECTORY.md`](docs/TOOLS_DIRECTORY.md).

## License

MIT ([`LICENSE`](LICENSE)).
