---
name: prediction-market-arbitrage-scanner
description: Scan real-time cross-venue prediction market arbitrage spreads, implied probabilities, and whale liquidity depth across Polymarket and Kalshi settled via x402 Base Mainnet USDC. Use when an autonomous trading, research, or forecasting agent needs live Polymarket vs Kalshi arbitrage opportunities or event odds.
---

# Cross-Venue Prediction Market Arbitrage & Odds Intelligence (Polymarket + Kalshi)

Query live cross-venue prediction market spreads, orderbook depth, and event probabilities between **Polymarket** and **Kalshi** via pay-per-request x402 v2 on Base Mainnet (`eip155:8453` USDC).

## When to Use This Skill
- Detecting risk-adjusted **YES/NO cross-venue price discrepancies** between Polymarket CLOB and Kalshi regulated markets.
- Feeding live market-implied probabilities into macro, election, crypto, or Fed rate forecasting workflows.
- Checking liquidity & spread efficiency before sizing an automated prediction-market order.

## Endpoints & Discovery
- **Gateway Origin:** `https://polymarket-kalshi-x402.injured187.workers.dev`
- **Discovery Manifest:** `GET https://polymarket-kalshi-x402.injured187.workers.dev/.well-known/x402.json` (or `GET https://polymarket-kalshi-x402.injured187.workers.dev/`)
- **Payment Protocol:** x402 v2 (`exact` scheme, Base Mainnet USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)
- **On-Chain Operator Passport:** Base ERC-8004 Agent `#1234430` (`https://www.8004scan.io/agents/8453/1234430`)

## Execution Pattern for Autonomous Buyer Agents
1. Send an unauthenticated `GET` request to inspect the HTTP `402 Payment Required` header (`PAYMENT-REQUIRED`) and `extensions.bazaar` schema.
2. Sign an EIP-3009 `TransferWithAuthorization` payload via `@x402/fetch` + `@x402/evm` (or Coinbase AgentKit) and retry with `PAYMENT-SIGNATURE`.
3. Filter returned opportunities by minimum net spread (`spreadPct >= 1.5`) and minimum venue liquidity before downstream execution.
