---
name: tron-stablecoin-wire-preflight
description: "Read-only pre-payment compliance verification across 9 networks (TRON, Solana SPL/Token-2022, Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet & Avalanche) via SKVerity v3.9.0. Checks contract/ATA freeze, USDt0 isBlocked, Pending MultiSig, OFAC/CSL sanctions, and supplier wallet continuity."
---

# 9-Chain Stablecoin Wire-Preflight (`SKVerity v3.9.0`)

Provides structured `PASS | REVIEW | FAIL` compliance assessments across TRON (`TRC-20 USDT`), Solana (`USDC`, `USDT`, `PYUSD`), Arbitrum/Polygon/OP Mainnet (`USDC`, `USD₮0`), Avalanche, Ethereum L1, BNB Smart Chain, and Base.

## References
- **Chain Playbook:** `https://api.skdatalabs.com/llms-full.txt`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.9.0"]`
- **Preview Endpoint (`$0.00`):** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&sample=1`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json` and Chain Playbook at `https://api.skdatalabs.com/llms-full.txt`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
