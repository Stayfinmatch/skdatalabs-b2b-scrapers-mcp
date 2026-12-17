---
name: tron-stablecoin-wire-preflight
description: "Read-only 9-chain USDT/USDC freeze, OFAC SDN & address-poisoning preflight across TRON, Solana, Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet & Avalanche."
---

# 9-Chain Stablecoin Wire-Preflight (`mcp@2.0.0`)

Structured `PASS | REVIEW | FAIL` pre-send wallet verification across TRON (`TRC-20 USDT`), Solana (`USDC`, `USDT`, `PYUSD`), and 7 EVM chains.

## Interfaces
- **Live Terminal (3 free checks/day):** `https://skdatalabs.com/usdt-firewall`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@2.0.0"]`
- **Preview Endpoint (`$0.00`):** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&sample=1`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates strictly over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`, Remote MCP at `https://api.skdatalabs.com/mcp`, and Chain Playbook at `https://api.skdatalabs.com/llms-full.txt`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or wallet private keys.
- **Human Authorization Boundary:** Unauthenticated queries use read-only preview quotas (`?sample=1` or free browser scans at `https://skdatalabs.com`); authenticated Whop/API-key or `x402` calls execute only when explicitly configured by the user.
