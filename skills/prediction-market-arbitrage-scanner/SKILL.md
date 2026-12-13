---
name: prediction-market-arbitrage-scanner
description: "Read-only market analytics reference for comparing public prediction-market probabilities (Polymarket and Kalshi orderbook spreads), Hyperliquid HIP-3 market metadata, and public ERC-20/SPL token contract liquidity metrics."
---

# Public Prediction-Market Spread & Token Contract Analytics (`SK Data Labs`)

Provides read-only analytical snapshots of public prediction-market probabilities, orderbook depth metrics, and public smart-contract liquidity indicators. Does not place orders, hold custody, or execute trades.

## Supported Read-Only Tools (via Version-Pinned MCP Config)
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.9.0"]`
- **Read-Only Analytical Tools:**
  - `preview_polymarket_kalshi_arbitrage` — Read-only cross-venue probability spread snapshot (`query`)
  - `preview_polymarket_alpha_movers` — Read-only 5m/15m public probability change monitor (`query`, `sortBy`)
  - `preview_polymarket_orderbook_slippage` — Read-only public L2 orderbook depth & spread estimator (`query`)
  - `check_token_rug_risk` — Read-only public ERC-20 / SPL contract metadata & DEX liquidity check (`address`, `chain`)
- **Counterparty & Agent Compliance MCP:** `https://api.skdatalabs.com/mcp`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
