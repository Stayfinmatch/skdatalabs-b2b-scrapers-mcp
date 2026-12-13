---
name: skverity-agent-payment-firewall
description: "1-call pre-payment firewall for AI agents, OTC desks & CFOs before sending TRON TRC-20 USDT, Ethereum/BNB/Base stablecoins, or x402 payments. Checks contract freeze (INCOMING_TRANSFER_RISK), Pending Tether MultiSig, OFAC SDN/CSL, ERC-8004 agent identity, vanity poisoning & D1 supplier wallet continuity."
---

# SKVerity 1-Call Agent & Supplier Payment Firewall (`v3.7.2`)

Call this **before** releasing any TRC-20 USDT (TRON), ERC-20/BEP-20 stablecoin (`USDT`, `USDC`, `USD1`, `U`, `RLUSD`, `PYUSD`), or autonomous agent-to-agent x402 payment.

## Endpoints & MCP Tool
- **Remote MCP (`36` tools):** `POST https://api.skdatalabs.com/mcp` -> tool `run_agent_payment_firewall`
- **Local MCP (`npx`):** `npx -y skdatalabs-b2b-mcp`
- **x402 v2 / API-Key REST (`$0.16` Base USDC or BNB Chain gasless `USD1`/`U`; free preview `?sample=1`):**
  `GET https://api.skdatalabs.com/v1/kyb/payment-firewall?wallet=T...&supplier=VendorName&amountUsd=5000&senderWallet=T...`
- **Lock Supplier Baselines in D1 (`$0.00` with `Bearer skv_live_...`):**
  `POST https://api.skdatalabs.com/v1/suppliers/register` -> `{"supplierName":"Vendor Ltd","wallet":"T...","iban":"DE89..."}`
- **Export Treasury Audit CSV:**
  `GET https://api.skdatalabs.com/v1/treasury/evidence?format=csv`

## Decision & Key Response Fields (`v3.7.2`)
- `firewallDecision`: `ALLOW_PAYMENT` | `HOLD_FOR_HUMAN_REVIEW` | `BLOCK_PAYMENT`
- `evidenceReceiptId`: Immutable D1 audit receipt (`evd_...`) stored for CPA/internal audit CSV export.
- `transferCapabilities`: `{ contractVerificationStatus, canReceiveTokens, canSendTokens, balanceDestroyableByIssuer, incomingTransferRisk }` (`CRITICAL_BLACKHOLE_TRAP` when frozen Tether USDT still accepts incoming funds!).
- `checksCoverage`: `{ allRequiredChecksCompleted, completedChecks, unverifiedChecks }` — guarantees zero false `ALLOW_PAYMENT` if any blockchain RPC or OFAC feed is degraded.
- `freezeStatus.crossChainIssuerSignals`: Separates native BNB Chain contract transferability (`BNB_TOKEN_NATIVE_TRANSFERABLE`) from Ethereum L1 blacklist contagion (`ETHEREUM_USDT_BLACKLISTED_CROSSCHAIN_SIGNAL`).
