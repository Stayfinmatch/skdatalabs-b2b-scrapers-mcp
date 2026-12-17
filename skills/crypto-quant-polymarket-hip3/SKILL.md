---
name: crypto-quant-polymarket-hip3
description: Real-time Polymarket vs Kalshi arbitrage scanner, Polymarket CLOB L2 $500/$2,500 VWAP slippage calculator, Hyperliquid HIP-3 stock/pre-IPO funding arbitrage, and 7-chain Solana/EVM Token RugCheck.
---
# Crypto Quant & DeFi Execution Guard Skill

Connect to `https://skdatalabs--polymarket-kalshi-hyperliquid-rugcheck-mcp.apify.actor/mcp`:
1. Before sizing any Polymarket trade, call `preview_polymarket_orderbook_slippage` to verify L2 ask-wall depth and exact `$500`/`$2,500` VWAP slippage in bps.
2. Scan `preview_polymarket_kalshi_arbitrage` and `scan_hyperliquid_hip3_arbitrage` for delta-neutral cross-venue spreads and funding APR dislocations.
3. Never execute an EVM or Solana token swap without running `check_token_rug_risk` (`SAFE` and `isHoneypot: false` required).

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates strictly over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`, Remote MCP at `https://api.skdatalabs.com/mcp`, and Chain Playbook at `https://api.skdatalabs.com/llms-full.txt`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or wallet private keys.
- **Human Authorization Boundary:** Unauthenticated queries use read-only preview quotas (`?sample=1` or free browser scans at `https://skdatalabs.com`); authenticated Whop/API-key or `x402` calls execute only when explicitly configured by the user.
