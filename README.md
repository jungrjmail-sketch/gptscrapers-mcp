# 2Space GPTscrapers MCP Starter Kit (50 Pay-Per-Event Web Data Tools)

Connect **50 production web scrapers** directly to **Claude Desktop, Claude Code, Cursor, ChatGPT, and n8n** via [Apify MCP](https://mcp.apify.com) with **\$0/mo idle cost** (covered by Apify's free \$5/mo platform allowance).

- **Directory & Zero-Login Live Browser Sandbox:** [https://gptscrapers.com/demos/](https://gptscrapers.com/demos/)
- **All 50 Tools on Apify Store:** [https://apify.com/2space?fpr=ubkfx9](https://apify.com/2space?fpr=ubkfx9)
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

## Featured 2Space MCP Actors (50 Public Total)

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

Full catalog of all 50 scrapers: [https://gptscrapers.com/](https://gptscrapers.com/)

---

## Pricing & License

- **Idle cost:** \$0.00/mo — runs on demand via Pay-Per-Event pricing inside your included \$5/mo free [Apify account](https://apify.com?fpr=ubkfx9).
- **License:** MIT ([`LICENSE`](LICENSE)).
