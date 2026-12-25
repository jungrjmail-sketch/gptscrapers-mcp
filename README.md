# 2Space GPTscrapers MCP Starter Kit (55 Live · 60 Total Actors)

[![2Space GPTscrapers MCP Badge](https://gptscrapers.com/api/badge?tool=b2b-domain-enricher)](https://gptscrapers.com/tools/)
[![Live Browser Sandbox](https://gptscrapers.com/api/badge?tool=universal-web-extractor-mcp)](https://gptscrapers.com/demos/)
[![Zero Idle Cost MCP](https://gptscrapers.com/api/badge?tool=llms-sitemap-rag-mcp)](https://gptscrapers.com/connect/)

Connect **55 live Pay-Per-Event web scrapers** (with **60 total actors** tracked in the [full tools directory](docs/TOOLS_DIRECTORY.md)) directly to **Claude Desktop, Claude Code, Cursor, ChatGPT, and n8n** via [Apify MCP](https://mcp.apify.com) with **$0/mo idle cost** (covered by Apify's free $5/mo platform allowance).

- **Full Tools Directory (All 60 Actors):** [`docs/TOOLS_DIRECTORY.md`](docs/TOOLS_DIRECTORY.md) · [gptscrapers.com/tools/](https://gptscrapers.com/tools/)
- **Zero-Login Live Browser Sandbox:** [https://gptscrapers.com/demos/](https://gptscrapers.com/demos/)
- **1-Click Client Setup Guide (Claude, ChatGPT, Cursor, n8n):** [https://gptscrapers.com/connect/](https://gptscrapers.com/connect/)
- **2027 Comparison & Benchmark Study:** [Best Web Scrapers for Claude & ChatGPT (2027)](https://gptscrapers.com/compare/best-web-scrapers-for-claude-and-chatgpt-2027/)
- **Embeddable Live SVG Badges:** [https://gptscrapers.com/badges/](https://gptscrapers.com/badges/)
- **All Public Actors on Apify Store:** [https://apify.com/2space?fpr=ubkfx9](https://apify.com/2space?fpr=ubkfx9)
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

See [`configs/claude_desktop_config.json`](configs/claude_desktop_config.json), [`configs/cursor_mcp.json`](configs/cursor_mcp.json), [`configs/n8n_http_mcp_workflow.json`](configs/n8n_http_mcp_workflow.json), and the full guide at [gptscrapers.com/connect/](https://gptscrapers.com/connect/).

---

## Local Stdio / Docker MCP Server (Zero Config Required)

This repository also ships a runnable Node.js (`src/index.mjs`) + `Dockerfile` MCP server that starts with **no required API keys**. Out of the box it searches the bundled 55-scraper catalog offline and runs live browser-sandbox previews via `https://gptscrapers.com/api/live-sandbox`; set optional `APIFY_TOKEN` to run full datasets on Apify Cloud via `run_2space_actor`.

```bash
# Run locally over stdio
npm install
npm start

# Or run via Docker
docker build -t gptscrapers-mcp .
docker run -i --rm -e APIFY_TOKEN="$APIFY_TOKEN" gptscrapers-mcp
```

---

## Categorized Deep Links & Live Badge Shields

| Category | Explore on GPTscrapers | Featured Actor | Live Shield |
| --- | --- | --- | --- |
| **B2B & Lead Gen** | [All Tools](https://gptscrapers.com/tools/) · [Demos](https://gptscrapers.com/demos/) | [`2space/b2b-domain-enricher`](https://gptscrapers.com/scrapers/b2b-domain-enricher/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=b2b-domain-enricher)](https://gptscrapers.com/scrapers/b2b-domain-enricher/) |
| **E-Commerce & Apps** | [All Tools](https://gptscrapers.com/tools/) · [Connect](https://gptscrapers.com/connect/) | [`2space/shopify-store-intel`](https://gptscrapers.com/scrapers/shopify-store-intel/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=shopify-store-intel)](https://gptscrapers.com/scrapers/shopify-store-intel/) |
| **Developer & AI** | [All Tools](https://gptscrapers.com/tools/) · [Compare](https://gptscrapers.com/compare/best-web-scrapers-for-claude-and-chatgpt-2027/) | [`2space/llms-sitemap-rag-mcp`](https://gptscrapers.com/scrapers/llms-sitemap-rag-mcp/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=llms-sitemap-rag-mcp)](https://gptscrapers.com/scrapers/llms-sitemap-rag-mcp/) |
| **Finance, SEC & Gov** | [All Tools](https://gptscrapers.com/tools/) · [Demos](https://gptscrapers.com/demos/) | [`2space/sec-edgar-intelligence`](https://gptscrapers.com/scrapers/sec-edgar-intelligence/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=sec-edgar-intelligence)](https://gptscrapers.com/scrapers/sec-edgar-intelligence/) |
| **Prediction Markets** | [All Tools](https://gptscrapers.com/tools/) · [Connect](https://gptscrapers.com/connect/) | [`2space/polymarket-kalshi-odds-scraper`](https://gptscrapers.com/scrapers/polymarket-kalshi-odds-scraper/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=polymarket-kalshi-odds-scraper)](https://gptscrapers.com/scrapers/polymarket-kalshi-odds-scraper/) |
| **Community & Social** | [All Tools](https://gptscrapers.com/tools/) · [Badges](https://gptscrapers.com/badges/) | [`2space/reddit-posts-comments-scraper`](https://gptscrapers.com/scrapers/reddit-posts-comments-scraper/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=reddit-posts-comments-scraper)](https://gptscrapers.com/scrapers/reddit-posts-comments-scraper/) |
| **Research, Bio & Media** | [All Tools](https://gptscrapers.com/tools/) · [Demos](https://gptscrapers.com/demos/) | [`2space/pubmed-biomedical-scraper`](https://gptscrapers.com/scrapers/pubmed-biomedical-scraper/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=pubmed-biomedical-scraper)](https://gptscrapers.com/scrapers/pubmed-biomedical-scraper/) |
| **Video & Transcripts** | [All Tools](https://gptscrapers.com/tools/) · [Connect](https://gptscrapers.com/connect/) | [`2space/youtube-transcript-metadata-mcp`](https://gptscrapers.com/scrapers/youtube-transcript-metadata-mcp/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=youtube-transcript-metadata-mcp)](https://gptscrapers.com/scrapers/youtube-transcript-metadata-mcp/) |
| **Music & Culture** | [All Tools](https://gptscrapers.com/tools/) · [Badges](https://gptscrapers.com/badges/) | [`2space/itunes-music-charts-scraper`](https://gptscrapers.com/scrapers/itunes-music-charts-scraper/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=itunes-music-charts-scraper)](https://gptscrapers.com/scrapers/itunes-music-charts-scraper/) |
| **Trending Knowledge** | [All Tools](https://gptscrapers.com/tools/) · [Compare](https://gptscrapers.com/compare/best-web-scrapers-for-claude-and-chatgpt-2027/) | [`2space/wikipedia-pageviews-trends-scraper`](https://gptscrapers.com/scrapers/wikipedia-pageviews-trends-scraper/) | [![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=wikipedia-pageviews-trends-scraper)](https://gptscrapers.com/scrapers/wikipedia-pageviews-trends-scraper/) |

Browse every single scraper with live badges and exact Pay-Per-Event pricing in [`docs/TOOLS_DIRECTORY.md`](docs/TOOLS_DIRECTORY.md).

---

## Embed a Live Status Badge

Add any 2Space MCP tool badge to your README, docs, or Notion page via [gptscrapers.com/badges/](https://gptscrapers.com/badges/):

```markdown
[![Claude & ChatGPT MCP Ready](https://gptscrapers.com/api/badge?tool=b2b-domain-enricher)](https://gptscrapers.com/scrapers/b2b-domain-enricher/)
```

---

## Pricing & License

- **Idle cost:** $0.00/mo — runs on demand via Pay-Per-Event pricing inside your included $5/mo free [Apify account](https://apify.com?fpr=ubkfx9).
- **Code License:** MIT ([`LICENSE`](LICENSE)).

---

## 2Space Open Web Benchmarks (CC-BY 4.0)

Open reference datasets and comparative benchmarks published by 2Space under **CC-BY 4.0** (free to cite, redistribute, and train/ground RAG pipelines with attribution):

- **Web Scrapers & MCP Speed/Cost Benchmark (2027):** [https://gptscrapers.com/compare/best-web-scrapers-for-claude-and-chatgpt-2027/](https://gptscrapers.com/compare/best-web-scrapers-for-claude-and-chatgpt-2027/)
- **GiftGPT.bot 2027 Gift Price Index (114 curated gifts, 10 categories):** [https://giftgpt.bot/compare/](https://giftgpt.bot/compare/)
- **ServerWrapped Discord Activity & Peak-Hours Benchmarks (2027):** [https://serverwrapped.com/benchmarks](https://serverwrapped.com/benchmarks)
