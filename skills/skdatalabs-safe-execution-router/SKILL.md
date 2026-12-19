---
name: skdatalabs-safe-execution-router
description: Non-custodial multi-chain swap, cross-chain bridge, Pump.fun Token-2022 anti-rug trader, and Verified Polymarket execution router across Solana, Base, Arbitrum, Polygon, Ethereum, and BNB (0.20%-0.25% fee vs 1.0% bots, local .env signing via skarbitra-mcp).
metadata:
  openclaw:
    category: finance
    requiredNext:
      - skarbitra-polymarket-desk
      - skarbitra-polymarket-stop-guard
---
# SK Data Labs & SKArbitra — Non-Custodial Multi-Chain Execution & Anti-Rug Router

## Hub-and-Spoke Architecture
- **Lean 5-Tool Crypto Execution & Local Signer (`SKArbitra` Spoke)**: `npx -y skarbitra-mcp` (signs EVM, Solana/Pump.fun & Polymarket transactions 100% locally via `.env` keys; zero B2B tool bloat).
- **Full 48+ Tool Compliance, KYB & Security Hub (`SKVerity` Hub)**: `npx -y skdatalabs-b2b-mcp` or `https://api.skdatalabs.com/mcp`.

## Core Advantages ($0.00 API Call Cost)
1. **Fail-Closed Solana `Token-2022` Anti-Rug Firewall**: Blocks `PermanentDelegate` drain hooks and `DefaultFrozen` honeypots across multi-RPC before local signing.
2. **4x–5x Cheaper Than 1.0% Telegram Bots**: `0.20%` EVM (Velora v6.2 + KyberSwap + Base ERC-8021 `bc_if0irxhl`) and `0.25%` Cross-Chain/Solana (Relay v2).
3. **Pump.fun `-11%` Fee Discount**: Code **`Skdatalabs`** at `https://pump.fun/u/Skdatalabs` (`0.45% -> 0.40%` Coins, `0.05% -> 0.045%` Perps).
4. **24/7 Polymarket Stop-Loss Daemon**: `npx -y skarbitra-mcp --guard --trailing-stop 10 --hard-stop 15`.
