---
name: skverity-tron-wire-preflight
description: "Pre-payment TRON TRC-20 USDT, Ethereum L1, BNB Chain & Base stablecoin freeze & continuity gatekeeper (v3.7.2). Detects live Tether blacklists (INCOMING_TRANSFER_RISK sinkhole trap), Pending MultiSig addBlackList(0x0ecb93c0), BNB vs ETH cross-chain signals, 26,342+ OFAC SDN/CSL & D1 supplier wallet swaps."
---

# SKVerity TRON & Multi-Chain Stablecoin Wire-Preflight (`v3.7.2`)

Screen single stablecoin payouts or 1,000-row ERP/Excel CSV batches **before** signing on TRON, Ethereum L1, BNB Smart Chain, Base, Stellar, or XRPL.

## Live Interfaces
- **1-Call Payment Firewall (`$0.16`):** `GET https://api.skdatalabs.com/v1/kyb/payment-firewall?wallet=T...&supplier=Name`
- **Wire-Preflight API (`$0.14` on Base `USDC` or BNB Chain gasless `USD1`/`U`; `?sample=1` free):** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=T...&supplier=Name`
- **Supplier Continuity & Audit CSV:** `POST /v1/suppliers/register`, `GET /v1/suppliers/history`, `GET /v1/treasury/evidence?format=csv`
- **Apify Batch CSV Actor #45 (`v1.2`):** https://apify.com/skdatalabs/tron-usdt-freeze-wire-preflight-kyb
- **1-Click Clay Shared Workbook:** https://app.clay.com/shared-workbook/share_0tpy5xd5JJfXdGNTQgk

## `v3.7.2` Technical Guarantees
1. **`INCOMING_TRANSFER_RISK` (`transferCapabilities`):** Frozen TRON/ETH Tether USDT contracts block `transfer`/`transferFrom` out (`canSendTokens: false`) while STILL allowing incoming transfers (`canReceiveTokens: true`, `incomingTransferRisk: "CRITICAL_BLACKHOLE_TRAP"`).
2. **BNB Chain vs. Ethereum L1 Separation:** Reports native BNB token transferability (`BNB_TOKEN_NATIVE_TRANSFERABLE`) separately from Ethereum L1 issuer blacklists (`ETHEREUM_USDT_BLACKLISTED_CROSSCHAIN_SIGNAL` -> `REVIEW`).
3. **Strict `checksCoverage`:** Never emits false `PASS` when an upstream RPC or OFAC sync is unreachable (`HOLD_AND_RETRY_UNVERIFIED_CHECKS`).
4. **Idempotent x402 Replay:** Retrying a settled `PAYMENT-SIGNATURE` returns cached `200 OK` (`X-SKVerity-Idempotent-Replay: true`) with `$0.00` extra charge.
