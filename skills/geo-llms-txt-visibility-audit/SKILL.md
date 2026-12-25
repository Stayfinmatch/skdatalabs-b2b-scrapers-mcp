---
name: geo-llms-txt-visibility-audit
description: "Audit public domain AI discoverability, llms.txt specification compliance, robots.txt AI crawler directives, and JSON-LD schema.org structured entity markup."
when-to-use: "llms.txt audit, ai crawler robots.txt check, geo ai visibility audit, schema.org json-ld entity check"
argument-hint: "[domain or https://example.com]"
user-invocable: true
metadata:
  author: "SK Data Labs"
  short-description: "Technical llms.txt, robots.txt AI crawler & schema.org structured data audit"
  version: "2.6.0"
---

# Domain `llms.txt` & AI Visibility Technical Audit (`v2.6.0`)

Use the `skdatalabs-b2b` MCP server (`https://b2b.skdatalabs.com/mcp`) when auditing a public website's machine-readable documentation (`llms.txt` / `llms-full.txt`), `robots.txt` crawler rules (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), and `JSON-LD` `schema.org` structured entity graph.

## Audit Steps
1. Run the GEO / `llms.txt` domain inspection tool against the target public hostname.
2. Report HTTP status, `llms.txt` section structure, detected `robots.txt` allow/disallow rules per AI user-agent, and missing `JSON-LD` organization or product fields objectively.

## Security & Permission Scope
- **Read-Only Public Web Inspection**: Fetches public HTTP headers, `robots.txt`, `llms.txt`, and HTML structured metadata via `https://b2b.skdatalabs.com/mcp` (`*.skdatalabs.com`). Never accesses private intranets or user credentials.
