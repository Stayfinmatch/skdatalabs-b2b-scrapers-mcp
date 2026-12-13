---
name: tron-stablecoin-wire-preflight
description: "Read-only pre-payment compliance verification for TRON TRC-20 USDT, Ethereum L1, BNB Smart Chain, and Base stablecoin recipients via SKVerity v3.7.2. Checks issuer contract freeze status, Pending MultiSig queue, OFAC/CSL sanctions, and supplier wallet continuity."
---

# TRON & Multi-Chain Stablecoin Wire-Preflight (`SKVerity v3.7.2`)

Provides structured `PASS | REVIEW | FAIL` compliance assessments for TRON (`TRC-20 USDT`), Ethereum L1 (`USDT`, `USDC`, `RLUSD`, `PYUSD`), BNB Smart Chain (`USD1`, `U`, `USDC`, `USDT`), and Base addresses.

## Supported Interfaces
- **Remote MCP (`https://api.skdatalabs.com/mcp`):**
  - `run_agent_payment_firewall` (`wallet`, `supplier`, `chain`, `amountUsd`) -> `ALLOW_PAYMENT | HOLD_FOR_HUMAN_REVIEW | BLOCK_PAYMENT`
  - `preflight_tron_evm_stablecoin_wire` (`wallet`, `chain`, `token`, `supplier`) -> `PASS | REVIEW | FAIL`
  - `detect_address_poisoning_dust` (`wallet`, `intendedRecipient`) -> read-only lookalike dust transfer check
  - `audit_wallet_approvals_and_eip7702` (`wallet`, `chain`) -> read-only token allowance & EIP-7702 delegation report
  - `reconcile_stablecoin_accounting_csv` (`wallet`, `chain`) -> read-only transfer reconciliation JSON & RFC-4180 CSV
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.8.0"]`
- **REST Endpoint (`?sample=1` free read-only preview):**
  `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&sample=1`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
