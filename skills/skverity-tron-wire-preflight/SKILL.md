---
name: skverity-tron-wire-preflight
description: "Pre-payment TRON TRC-20, Ethereum L1 & BNB stablecoin compliance gatekeeper. Live Tether isBlackListed freeze trap check (java-tron #6523 bypass), Pending MultiSig addBlackList(0x0ecb93c0) scanner, BEC wallet-swap continuity memory, OFAC SDN & native Clay Inbound Webhook streaming."
---

# SKVerity TRON & EVM Stablecoin Freeze & OTC Payout Preflight (`v3.5.2`)

Screen single stablecoin payouts or 1,000-row ERP/Excel CSV batches **before** signing on TRON, Ethereum L1, BNB Chain, Base, Stellar, or XRPL.

## What It Catches
- **Live Tether `isBlackListed` Freeze Traps:** Prevents permanent capital lock-up on TRC-20 (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`) and ERC-20 USDT wallets that can still receive incoming funds after freeze.
- **Pending Tether MultiSig Freeze Window (`addBlackList 0x0ecb93c0`):** Detects unexecuted MultiSig freeze proposals on TRON (`TWd4WrZ9wn84f5x1hZhL4DHvk738ns5jwb`) & Ethereum L1 (`0xC6CDE7C39eB2f0F0095F41570af89eFC2C1Ea828`) before execution.
- **BEC Wallet-Swap Continuity Memory & OFAC SDN:** Flags silent supplier wallet changes and sanctioned addresses with deterministic `PASS | REVIEW | FAIL` verdicts + SHA-256 provenance.

## Access Channels
- **x402 v2 Pay-Per-Call (Base CDP + PayAI, $0.08/call):** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&chain=tron` (add `&sample=1` for free `$0.00` schema test)
- **Apify Batch Actor #45 (`v1.1`):** https://apify.com/skdatalabs/tron-usdt-freeze-wire-preflight-kyb
- **1-Click Clay Webhook Workbook:** https://app.clay.com/shared-workbook/share_0tpy5xd5JJfXdGNTQgk
- **Remote MCP & Docs:** https://api.skdatalabs.com/docs | https://skdatalabs.com/clay
