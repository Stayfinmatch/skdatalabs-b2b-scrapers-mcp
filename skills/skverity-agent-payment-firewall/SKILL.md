---
name: skverity-agent-payment-firewall
description: "Pre-payment compliance check for supplier wires and x402 endpoints (SKVerity v3.7.2). Evaluates target-contract blacklist status (transferCapabilities), Pending Tether MultiSig proposals, 26,342+ OFAC SDN/CSL entities, ERC-8004 agent registration, lookalike address alerts, and supplier account continuity."
---

# SKVerity Pre-Payment Compliance Firewall (`v3.7.2`)

Use this reference when a user or treasury workflow requests a pre-payment risk check on a TRON (`T...`) or EVM (`0x...`) recipient address before approving a payout.

## Supported Interfaces
- **Streamable HTTP Remote MCP (`36` tools):** `https://api.skdatalabs.com/mcp` -> tool `run_agent_payment_firewall`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.8.0"]`
- **REST Endpoint (`$0.16` x402 / 1 API credit; `?sample=1` free read-only preview):**
  `GET https://api.skdatalabs.com/v1/kyb/payment-firewall?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&supplier=VendorName&sample=1`
- **Supplier Baseline Continuity & Audit Export (with `SKVERITY_API_KEY` configured by user):**
  - `POST https://api.skdatalabs.com/v1/suppliers/register`
  - `GET https://api.skdatalabs.com/v1/suppliers/history`
  - `GET https://api.skdatalabs.com/v1/treasury/evidence?format=csv`

## Key Output Fields
- `firewallDecision`: `ALLOW_PAYMENT` | `HOLD_FOR_HUMAN_REVIEW` | `BLOCK_PAYMENT`
- `evidenceReceiptId`: Audit log identifier (`evd_...`) for CSV export.
- `transferCapabilities`: Reports `contractVerificationStatus`, `canReceiveTokens`, `canSendTokens`, `balanceDestroyableByIssuer`, and `incomingTransferRisk` (`CRITICAL_BLACKHOLE_TRAP` when a frozen Tether USDT address still accepts incoming transfers).
- `checksCoverage`: Lists `completedChecks` and `unverifiedChecks` so degraded upstream RPCs return `HOLD_FOR_HUMAN_REVIEW` rather than a false `ALLOW_PAYMENT`.

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
