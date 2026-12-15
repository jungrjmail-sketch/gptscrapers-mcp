# 2Space GPTscrapers MCP Starter Kit (55 Pay-Per-Event Web Data Tools)

Connect **55 production web scrapers** directly to **Claude Desktop, Claude Code, Cursor, ChatGPT, and n8n** via [Apify MCP](https://mcp.apify.com) with **$0/mo idle cost** (covered by Apify's free $5/mo platform allowance).

- **Directory & Zero-Login Live Browser Sandbox:** [https://gptscrapers.com/demos/](https://gptscrapers.com/demos/)
- **All 55 Tools on Apify Store:** [https://apify.com/2space?fpr=ubkfx9](https://apify.com/2space?fpr=ubkfx9)
- **Blog & Playbooks:** [https://gptscrapers.com/blog/](https://gptscrapers.com/blog/)

---

## 1-Line Setup (`claude mcp add`)

### Connect Top High-Intent Bundle
```bash
claude mcp add twospace-scrapers "https://mcp.apify.com?tools=2space/b2b-domain-enricher,2space/shopify-store-intel,2space/polymarket-kalshi-odds-scraper,2space/reddit-posts-comments-scraper,2space/youtube-transcript-metadata-mcp,2space/sec-edgar-intelligence,2space/itunes-music-charts-scraper,2space/wikipedia-pageviews-trends-scraper" -t http
```

### Or Connect Individual Actors
```bash
# B2B Emails & Tech Stack (zero login required in browser sandbox)
claude mcp add b2b-domain-enricher "https://mcp.apify.com?tools=2space/b2b-domain-enricher" -t http

# Polymarket & Kalshi Live Prediction Market Odds
claude mcp add polymarket-kalshi "https://mcp.apify.com?tools=2space/polymarket-kalshi-odds-scraper" -t http

# Reddit Threads & Sentiment (No OAuth needed)
claude mcp add reddit-threads "https://mcp.apify.com?tools=2space/reddit-posts-comments-scraper" -t http
```

See [`configs/claude_desktop_config.json`](configs/claude_desktop_config.json), [`configs/cursor_mcp.json`](configs/cursor_mcp.json), and [`configs/n8n_http_mcp_workflow.json`](configs/n8n_http_mcp_workflow.json) for drop-in templates.

---

## Local Stdio / Docker MCP Server (Zero Config Required)

This repository also ships a runnable Node.js (`src/index.mjs`) + `Dockerfile` MCP server that starts with **no required API keys**. Out of the box it searches all 55 2Space scrapers offline and runs live browser-sandbox previews via `https://gptscrapers.com/api/live-sandbox`; set optional `APIFY_TOKEN` to run full datasets on Apify Cloud via `run_2space_actor`.

```bash
# Run locally over stdio
npm install
npm start

# Or run via Docker
docker build -t gptscrapers-mcp .
docker run -i --rm -e APIFY_TOKEN="$APIFY_TOKEN" gptscrapers-mcp
```

---

## Featured 2Space MCP Actors (55 Public Total)

| Category | Actor Slug | Live Page & Free Sandbox |
| --- | --- | --- |
| B2B Leads | `2space/b2b-domain-enricher` | [gptscrapers.com/scrapers/b2b-domain-enricher/](https://gptscrapers.com/scrapers/b2b-domain-enricher/) |
| E-Commerce | `2space/shopify-store-intel` | [gptscrapers.com/scrapers/shopify-store-intel/](https://gptscrapers.com/scrapers/shopify-store-intel/) |
| Prediction Markets | `2space/polymarket-kalshi-odds-scraper` | [gptscrapers.com/scrapers/polymarket-kalshi-odds-scraper/](https://gptscrapers.com/scrapers/polymarket-kalshi-odds-scraper/) |
| Community & Social | `2space/reddit-posts-comments-scraper` | [gptscrapers.com/scrapers/reddit-posts-comments-scraper/](https://gptscrapers.com/scrapers/reddit-posts-comments-scraper/) |
| Video & Transcripts | `2space/youtube-transcript-metadata-mcp` | [gptscrapers.com/scrapers/youtube-transcript-metadata-mcp/](https://gptscrapers.com/scrapers/youtube-transcript-metadata-mcp/) |
| Finance & Filings | `2space/sec-edgar-intelligence` | [gptscrapers.com/scrapers/sec-edgar-intelligence/](https://gptscrapers.com/scrapers/sec-edgar-intelligence/) |
| Music Charts | `2space/itunes-music-charts-scraper` | [gptscrapers.com/scrapers/itunes-music-charts-scraper/](https://gptscrapers.com/scrapers/itunes-music-charts-scraper/) |
| Cultural Trends | `2space/wikipedia-pageviews-trends-scraper` | [gptscrapers.com/scrapers/wikipedia-pageviews-trends-scraper/](https://gptscrapers.com/scrapers/wikipedia-pageviews-trends-scraper/) |

Full catalog of all 55 scrapers: [https://gptscrapers.com/](https://gptscrapers.com/)

---

## Pricing & License

- **Idle cost:** $0.00/mo — runs on demand via Pay-Per-Event pricing inside your included $5/mo free [Apify account](https://apify.com?fpr=ubkfx9).
- **License:** MIT ([`LICENSE`](LICENSE)).
