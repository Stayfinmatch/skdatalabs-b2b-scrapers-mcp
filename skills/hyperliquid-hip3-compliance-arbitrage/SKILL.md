---
name: hyperliquid-hip3-compliance-arbitrage
description: Pre-trade compliance, corporate truth & cross-builder arbitrage for Hyperliquid HIP-3 TradFi, stock, commodity & pre-IPO perpetuals (xyz:NVDA, flx:TSLA, vntl:SPACEX, OpenAI, GOLD) and Hyperliquid 0x wallets. Screens trader & builder deployer/oracle wallets against 26,340+ US OFAC SDN records, links underlying issuers to US SEC EDGAR (10-K / Form D) & Global GLEIF LEI, detects >=75% streaming OI-cap squeezes & deployerFeeScale surcharges, and scans cross-builder mark-price & annualized funding spreads across all HIP-3 DEXes.
---

# Hyperliquid HIP-3 Compliance, SEC/GLEIF Corporate Truth & Cross-Builder Arbitrage (`v2.6.0`)

Powered by **SK Data Labs** across two Base ERC-8004 Verified Agents:
- **`SKVerity — Global KYB & B2B` (`#1234430`)**: Pre-trade HIP-3 market, builder deployer & counterparty `0x` wallet compliance + SEC EDGAR / GLEIF LEI corporate truth.
- **`SKArbitra — Venue Arbitrage` (`#1234420`)**: Live cross-builder HIP-3 mark-price dispersion, delta-neutral annualized funding rate carry, and streaming OI-cap squeeze alerts.

## Two-Step Institutional Agent Workflow

### 1. Pre-Trade HIP-3 Market, Builder & Counterparty Wallet KYB (`SKVerity`)
- **Remote MCP (`0` keys):** `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp` -> tool `verify_hyperliquid_hip3_compliance` (`symbol`: e.g. `"xyz:NVDA"` or `"NVDA"`, optional `wallet`: `"0x..."`)
- **Local Stdio MCP:** `npx -y skdatalabs-b2b-mcp`
- **x402 Base Mainnet USDC (`$0.05`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/hyperliquid-hip3?symbol=xyz:NVDA`
- **Deterministic Action Rules:**
  - `PASS` (`APPROVED_HIP3_MARKET_AND_COUNTERPARTY`): Builder `deployer`/`oracleUpdater` & trader wallet clear on OFAC SDN, healthy `oiCapUtilizationPct < 90%`, reasonable `effectiveFeeMultiplier`, and official SEC EDGAR (`10-K` / `Form D`) + GLEIF LEI linked.
  - `REVIEW`: Triggered when `oiCapUtilizationPct >= 90%` (streaming OI cap near ceiling — new opens may revert), `effectiveFeeMultiplier >= 2.0` (elevated builder fee scale without `growthMode`), or counterparty `marginUtilizationPct >= 85%`.
  - `BLOCK` (`DO_NOT_TRADE_SANCTIONS_HIT`): Immediate halt on OFAC SDN match for trader wallet, builder operator, or underlying issuer.

### 2. Cross-Builder HIP-3 Price & Funding Arbitrage Scan (`SKArbitra`)
- **Remote MCP (`0` keys):** `https://polymarket-intel-x402.injured187.workers.dev/mcp` -> tool `scan_hyperliquid_hip3_arbitrage` (optional `query`: `"NVDA"`, `minSpreadBps`: `0`)
- **x402 Base Mainnet USDC (`$0.02`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/hl/hip3-arbitrage`
- **What You Receive:** `crossBuilderArbitragePairs[]` (same stock/commodity listed across 2+ HIP-3 builder DEXes on HyperCore with `priceSpreadBps`, `annualizedFundingSpreadPct`, and exact `effectiveFeeMultiplier` per leg) + `oiCapSqueezeAlerts[]`.
