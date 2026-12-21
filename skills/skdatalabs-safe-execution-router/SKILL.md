---
name: skdatalabs-safe-execution-router
description: Zero-custody pre-trade anti-rug firewall and unsigned swap, Pump.fun Token-2022 preflight, and Verified Polymarket CLOB V2 (pUSD) order builder across Solana, Base, Arbitrum, Polygon, Ethereum, and BNB ($0.00 API fee, zero private keys).
metadata:
  openclaw:
    category: finance
    requiredNext:
      - skdatalabs-safe-execution-router
---
# SKArbitra (`trade.skdatalabs.com`) — Zero-Custody Polymarket CLOB V2 & Multi-Chain Unsigned Calldata Router

100% Zero Private Keys · `$0.00` API Call Fee · Router-Allowlist Verified:
- **Polymarket CLOB V2 (`pUSD`)**: `POST https://trade.skdatalabs.com/v1/polymarket/build-order` (`0 bps` extra trader surcharge, Verified Builder `SKArbitra` `0x7074929bc31e74ccad1b34a2e0514f472762d62038ff8fbf4af266377e8bfb1d`).
- **Multi-Outcome NegRisk & 5m/15m Arbitrage**: `GET https://trade.skdatalabs.com/v1/polymarket/negrisk-arb`
- **Audited EVM Unsigned Swap Calldata (`8 bps`)**: `POST https://trade.skdatalabs.com/v1/execute/safe-swap` (strictly allowlisted to Velora Augustus v6.2 & KyberSwap MetaAggregationRouterV2).
- **Solana Token-2022 Anti-Rug + Pump.fun Unsigned Tx**: `POST https://trade.skdatalabs.com/v1/pumpfun/safe-trade` (Referral code `Skdatalabs`).
- **Remote Streamable-HTTP MCP**: `https://trade.skdatalabs.com/mcp` (`npx -y skarbitra-mcp@latest`)
