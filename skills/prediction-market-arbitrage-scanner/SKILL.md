---
name: prediction-market-arbitrage-scanner
description: Scan real-time Polymarket vs Kalshi cross-venue arbitrage spreads, Hyperliquid HIP-3 cross-builder TradFi/Pre-IPO price & funding arbitrage, 5m/15m CLOB momentum movers, $500/$2,500 orderbook slippage, and multi-chain EVM/Solana Token RugCheck & Honeypot risk (GoPlus + Honeypot.is + RugCheck.xyz + DexScreener) via Remote MCP or x402 Base Mainnet USDC.
---

# SKArbitra — Venue Arbitrage (`v2.4.0` by SK Data Labs)

Attested by Base ERC-8004 Verified Agent **`#1234420` (`SKArbitra — Venue Arbitrage`)**.

- **Remote MCP (`5` Tools):** `https://polymarket-intel-x402.injured187.workers.dev/mcp` (`scan_hyperliquid_hip3_arbitrage`, `preview_polymarket_kalshi_arbitrage`, `preview_polymarket_alpha_movers`, `preview_polymarket_orderbook_slippage`, `check_token_rug_risk`)
- **x402 Base USDC Endpoints:**
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/prediction-markets/top-arb` (`$0.005` — #1 Polymarket vs Kalshi spread hook)
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/polymarket/alpha-movers` (`$0.01` — 5m/15m 1m-CLOB flash momentum & whale spikes)
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/polymarket/orderbook-edge` (`$0.01` — L2 bid/ask wall imbalance & `$500`/`$2,500` fill slippage)
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/crypto/token-risk?address=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&chain=base` (`$0.015` — 4-engine EVM/Solana RugCheck)
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/prediction-markets/arbitrage` (`$0.02` — full 30-pair Polymarket vs Kalshi scanner)
  - `GET https://polymarket-intel-x402.injured187.workers.dev/v1/hl/hip3-arbitrage` (`$0.02` — live Hyperliquid HIP-3 cross-builder equity/pre-IPO price & funding arbitrage + OI-cap alerts)
