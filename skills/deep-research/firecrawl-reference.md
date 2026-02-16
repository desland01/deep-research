# Firecrawl MCP Reference

## Layer 1: Quick Decision Table

Use this to pick the right Firecrawl tool instantly.

| I need to... | Tool | Key params | Credits |
|---|---|---|---|
| Search the web for info | `mcp__firecrawl-mcp__firecrawl_search` | `query`, `limit` | 2 per 10 results |
| Get content from a known URL | `mcp__firecrawl-mcp__firecrawl_scrape` | `url`, `formats: ["markdown"]` | 1 per page |
| Scrape multiple known URLs | `mcp__firecrawl-mcp__firecrawl_batch_scrape` | `urls`, `options` | 1 per page |
| Discover all URLs on a site | `mcp__firecrawl-mcp__firecrawl_map` | `url`, `search` | 1 |
| Crawl a site section | `mcp__firecrawl-mcp__firecrawl_crawl` | `url`, `limit`, `maxDiscoveryDepth` | 1 per page |
| Extract structured JSON from pages | `mcp__firecrawl-mcp__firecrawl_extract` | `urls`, `prompt`, `schema` | varies |

**Default for web search**: Always use `firecrawl_search` instead of `WebSearch`.
**Default for reading a URL**: Always use `firecrawl_scrape` instead of `WebFetch`.

---

## Layer 2: Common Patterns

### Web Search (most common)
```json
{
  "query": "your search terms",
  "limit": 5,
  "sources": [{"type": "web"}]
}
```

To also scrape the result pages:
```json
{
  "query": "your search terms",
  "limit": 3,
  "scrapeOptions": {
    "formats": ["markdown"],
    "onlyMainContent": true
  }
}
```

**Search sources**: `web` (default), `news`, `images`. Limit applies per source type.

**Search categories** (filter by site type):
- `github`: GitHub repos, code, issues
- `research`: arXiv, Nature, IEEE, PubMed
- `pdf`: PDF documents

**Time filters** (via `tbs` param):
- `qdr:h` past hour, `qdr:d` past 24h, `qdr:w` past week, `qdr:m` past month, `qdr:y` past year

### Single Page Scrape
```json
{
  "url": "https://example.com",
  "formats": ["markdown"],
  "onlyMainContent": true,
  "maxAge": 172800000
}
```

**Performance tip**: `maxAge: 172800000` (2-day cache) makes scrapes up to 5x faster. Use `maxAge: 0` for fresh content.

### Site Discovery (Map then Scrape)
```json
{
  "url": "https://docs.example.com",
  "search": "api reference",
  "limit": 50
}
```
Use `map` to find URLs, then `scrape` or `batch_scrape` to get content.

### Structured Data Extraction
```json
{
  "urls": ["https://example.com/pricing"],
  "prompt": "Extract all pricing plans with name, price, and features",
  "schema": {
    "type": "object",
    "properties": {
      "plans": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "name": {"type": "string"},
            "price": {"type": "number"},
            "features": {"type": "array", "items": {"type": "string"}}
          }
        }
      }
    }
  }
}
```

---

## Layer 3: Full API Details

### Scrape Formats
| Format | Description |
|--------|-------------|
| `markdown` | Clean markdown, ideal for LLM consumption |
| `html` | Parsed HTML |
| `rawHtml` | Unmodified HTML |
| `screenshot` | Page screenshot (supports `fullPage`, `quality`, `viewport`) |
| `links` | All links on the page |
| `summary` | AI-generated summary |
| `json` | Structured extraction with schema/prompt |
| `branding` | Brand identity extraction (colors, fonts, typography) |
| `changeTracking` | Diff against previous scrape |

### Scrape Actions (interact before scraping)
Available action types: `wait`, `click`, `screenshot`, `write`, `press`, `scroll`, `scrape`, `executeJavascript`, `generatePDF`

Example: Login then scrape
```json
{
  "url": "https://example.com/login",
  "formats": ["markdown"],
  "actions": [
    {"type": "write", "text": "user@example.com"},
    {"type": "press", "key": "Tab"},
    {"type": "write", "text": "password"},
    {"type": "click", "selector": "button[type='submit']"},
    {"type": "wait", "milliseconds": 1500}
  ]
}
```

### Location and Language
```json
{
  "url": "https://example.com",
  "location": {
    "country": "US",
    "languages": ["en"]
  }
}
```

### Crawl Options
| Param | Description | Default |
|-------|-------------|---------|
| `maxDiscoveryDepth` | How deep to follow links | - |
| `limit` | Max pages to crawl | - |
| `allowExternalLinks` | Follow links to other domains | false |
| `deduplicateSimilarURLs` | Skip near-duplicate URLs | false |
| `includePaths` | Only crawl URLs matching these patterns | - |
| `excludePaths` | Skip URLs matching these patterns | - |

**Warning**: Crawl responses can be very large. Use `map` + `batch_scrape` for better control.

### Map Options
| Param | Description |
|-------|-------------|
| `search` | Filter URLs by search term |
| `sitemap` | `include`, `skip`, or `only` |
| `includeSubdomains` | Include subdomains |
| `limit` | Max URLs to return (up to 100k) |
| `ignoreQueryParameters` | Deduplicate by path |

### Cost Reference
| Operation | Credits |
|-----------|---------|
| Search (10 results) | 2 |
| Basic scrape | 1 per page |
| PDF parsing | 1 per PDF page |
| Enhanced proxy | +4 per page |
| JSON mode (structured extraction) | +4 per page |
| Map | 1 |

### Caching
- Default `maxAge`: 172800000ms (2 days)
- Set `maxAge: 0` for always-fresh
- Set `storeInCache: false` to skip caching
- `changeTracking` format bypasses cache

### Rate Limits and Retries
- Built-in exponential backoff on rate limits
- Configurable via env vars:
  - `FIRECRAWL_RETRY_MAX_ATTEMPTS` (default: 3)
  - `FIRECRAWL_RETRY_INITIAL_DELAY` (default: 1000ms)
  - `FIRECRAWL_RETRY_MAX_DELAY` (default: 10000ms)
  - `FIRECRAWL_RETRY_BACKOFF_FACTOR` (default: 2)

### Agent Feature (New)
Autonomous web data gathering. Describe what you need, it searches, navigates, and extracts.
```json
{
  "prompt": "Find the pricing plans for Notion"
}
```
Not available via MCP tools yet, API-only at `POST /v2/agent`.

### Async Operations
- `crawl` and `batch_scrape` are async. They return an operation ID.
- Check status with `firecrawl_check_crawl_status` or `firecrawl_check_batch_status`.
- Results expire after 24 hours.

---

## When NOT to Use Firecrawl

| Situation | Use Instead |
|-----------|-------------|
| Searching local files | `Grep`, `Glob` |
| Reading a file on disk | `Read` |
| GitHub-specific operations (PRs, issues) | `gh` CLI or GitHub MCP tools |
| Authenticated service (Google Docs, Jira) | Service-specific MCP tool |

## Setup
- Package: `firecrawl-mcp` (npm, stdio transport)
- Config: `~/.claude.json` under mcpServers
- API key: `FIRECRAWL_API_KEY` env var
- Docs: https://docs.firecrawl.dev
