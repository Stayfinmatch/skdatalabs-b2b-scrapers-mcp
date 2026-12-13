---
name: skverity-tron-wire-preflight
description: "Read-only TRON TRC-20 USDT, Ethereum L1, BNB Chain, and Base stablecoin preflight check (SKVerity v3.7.2). Reports token contract freeze state (transferCapabilities), Pending MultiSig proposals, BNB vs Ethereum cross-chain signals, 26,342+ OFAC/CSL entries, and supplier wallet continuity."
---

# SKVerity TRON & Multi-Chain Stablecoin Wire-Preflight (`v3.7.2`)

Use this reference to inspect stablecoin recipient addresses on TRON, Ethereum L1, BNB Smart Chain, Base, Stellar, or XRPL prior to user-approved settlement.

## Supported Interfaces
- **Streamable HTTP Remote MCP:** `https://api.skdatalabs.com/mcp` -> tool `preflight_tron_evm_stablecoin_wire`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.8.0"]`
- **REST Endpoint (`$0.14` x402 / 1 API credit; `?sample=1` free read-only preview):**
  `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&chain=tron&sample=1`
- **Batch CSV Review on Apify Store (`v1.2`):** `https://apify.com/skdatalabs/tron-usdt-freeze-wire-preflight-kyb`
- **Clay Shared Workbook Template:** `https://app.clay.com/shared-workbook/share_0tpy5xd5JJfXdGNTQgk`

## Key `v3.7.2` Verification Guarantees
1. **`transferCapabilities`:** Distinguishes outgoing freeze (`canSendTokens: false`) from incoming blackhole risk (`canReceiveTokens: true`, `incomingTransferRisk: "CRITICAL_BLACKHOLE_TRAP"` on frozen TRON/Ethereum Tether USDT).
2. **BNB Chain vs. Ethereum L1 Separation:** Reports native BNB token transferability (`BNB_TOKEN_NATIVE_TRANSFERABLE`) separately from cross-chain Ethereum L1 issuer blacklists (`ETHEREUM_USDT_BLACKLISTED_CROSSCHAIN_SIGNAL` -> `REVIEW`).
3. **`checksCoverage` Completeness:** Lists `completedChecks` and `unverifiedChecks`; unreachable RPCs downgrade to `REVIEW` (`HOLD_AND_RETRY_UNVERIFIED_CHECKS`).

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
