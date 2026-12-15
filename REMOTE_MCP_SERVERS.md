# SK Data Labs — Always-Warm Multi-Tenant MCP & OpenAPI Servers

Production-grade, zero-cold-start (`<400ms`) **Streamable-HTTP Model Context Protocol (`/mcp`) & OpenAPI 3.1 REST Servers** for AI Agents (Claude Desktop, Claude Code, Cursor, Windsurf, OpenClaw, LangGraph, and n8n).

## 1. Free Trial Gateway (3 Free Live Calls / Day, Zero API Key)

```json
{
  "mcpServers": {
    "skdatalabs-freemium": {
      "type": "http",
      "url": "https://api.skdatalabs.com/mcp"
    }
  }
}
```

## 2. Always-Warm Production Paid MCP Servers (Unlimited Quota, Zero-Empty-Charge PPE)

Authenticate with `Authorization: Bearer YOUR_APIFY_API_TOKEN`:

| Specialized Server | Streamable-HTTP `/mcp` Endpoint | OpenAPI 3.1 Spec | Core Capabilities |
| :--- | :--- | :--- | :--- |
| **1. SKVerity FinTech, OFAC, IBAN/VAT KYB & 9-Chain Payment Firewall** | `https://skdatalabs--skverity-payment-firewall-kyb-b2b-mcp.apify.actor/mcp` | [`/openapi.json`](https://skdatalabs--skverity-payment-firewall-kyb-b2b-mcp.apify.actor/openapi.json) | 9-chain USDT/USDC smart-contract freeze check, OFAC/UN/UK sanctions, Invoice IBAN swap guard, EU VIES VAT, GLEIF LEI |
| **2. Crypto Quant: Polymarket vs Kalshi, CLOB L2, Hyperliquid HIP-3 & 7-Chain RugCheck** | `https://skdatalabs--polymarket-kalshi-hyperliquid-rugcheck-mcp.apify.actor/mcp` | [`/openapi.json`](https://skdatalabs--polymarket-kalshi-hyperliquid-rugcheck-mcp.apify.actor/openapi.json) | Direct native Polymarket vs Kalshi spreads, CLOB L2 `$500/$2,500` VWAP slippage, Hyperliquid HIP-3 stock/pre-IPO perps, 7-chain Solana/EVM RugCheck |
| **3. AI Visibility, GEO, 16-Bot Crawler & `llms.txt v2` Agency Auditor** | `https://skdatalabs--ai-visibility-geo-llms-txt-auditor-mcp.apify.actor/mcp` | [`/openapi.json`](https://skdatalabs--ai-visibility-geo-llms-txt-auditor-mcp.apify.actor/openapi.json) | 16-bot `robots.txt` matrix (`OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`), `llms.txt v2` AST validator & generator, public AI citation graph & agency lead emails |

## Apify Storefront Links
- [SKVerity FinTech & 9-Chain Stablecoin Payment Firewall MCP](https://apify.com/skdatalabs/skverity-payment-firewall-kyb-b2b-mcp)
- [Polymarket, Kalshi, Hyperliquid HIP-3 & 7-Chain Token RugCheck MCP](https://apify.com/skdatalabs/polymarket-kalshi-hyperliquid-rugcheck-mcp)
- [AI Visibility, GEO & `llms.txt v2` Agency Auditor MCP](https://apify.com/skdatalabs/ai-visibility-geo-llms-txt-auditor-mcp)
