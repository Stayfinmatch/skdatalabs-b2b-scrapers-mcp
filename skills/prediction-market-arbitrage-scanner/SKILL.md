---
name: prediction-market-arbitrage-scanner
description: Scan real-time Polymarket vs Kalshi cross-venue arbitrage spreads, 5m/15m CLOB momentum movers, $500/$2,500 orderbook slippage, and multi-chain EVM/Solana Token RugCheck & Honeypot risk (GoPlus + Honeypot.is + RugCheck.xyz + DexScreener) via Remote MCP or x402 Base Mainnet USDC. Use when an autonomous trading, DeFi, or forecasting agent needs prediction market edge or pre-swap token safety checks.
---

# Prediction Market Arbitrage (Polymarket + Kalshi) & Multi-Chain Token RugCheck Pro (v2.3.0)

Real-time prediction-market quant execution intelligence and multi-source token security screening attested by Base ERC-8004 Verified Agent `#1234420` (`5.0/5.0` on-chain score).

## Option A — Zero-Install Remote MCP (`4` Tools over Streamable HTTP)

```json
{
  "mcpServers": {
    "skdatalabs-quant-alpha": {
      "type": "streamable-http",
      "url": "https://polymarket-intel-x402.injured187.workers.dev/mcp"
    }
  }
}
```

### MCP Tools
1. `check_token_rug_risk` — Multi-chain EVM (`base`, `ethereum`, `arbitrum`, `bsc`, `optimism`, `polygon`) & `solana` token security check returning `SAFE | CAUTION | HIGH_RISK | CRITICAL_HONEYPOT`, buy/sell tax %, holder concentration, LP liquidity, and SHA-256 provenance.
2. `preview_polymarket_kalshi_arbitrage` — Live cross-venue YES/NO arbitrage spreads between Polymarket CLOB and Kalshi.
3. `preview_polymarket_alpha_movers` — Intraday 5m/15m/1h probability momentum & volume spikes from 1-minute CLOB candles.
4. `preview_polymarket_orderbook_slippage` — L2 orderbook wall imbalance & `$500` / `$2,500` USDC fill slippage simulator.

## Option B — Autonomous x402 v2 Base Mainnet USDC Endpoints (`eip155:8453`)
- **Multi-Chain Token RugCheck Pro (`$0.01 USDC`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/crypto/token-risk?address=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&chain=base`
  *(Confirmed BaseScan Settlement Proof: `0x830e123ad00dc519ebd7fb79da6cf2e5bf3e97674263c167cd642324c700d3d0`)*
- **Top #1 Cross-Venue Arbitrage Spread (`$0.005 USDC`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/prediction-markets/top-arb`
- **Polymarket 5m/15m CLOB Alpha Movers (`$0.005 USDC`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/polymarket/alpha-movers`
- **Polymarket L2 Orderbook & Slippage (`$0.005 USDC`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/polymarket/orderbook-edge`
- **Full Polymarket vs Kalshi Arbitrage Scanner (`$0.01 USDC`):** `GET https://polymarket-intel-x402.injured187.workers.dev/v1/prediction-markets/arbitrage`
