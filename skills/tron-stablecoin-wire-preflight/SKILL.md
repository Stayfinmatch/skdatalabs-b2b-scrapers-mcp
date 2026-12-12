---
name: tron-stablecoin-wire-preflight
description: Run pre-send TRON TRC-20 USDT, Ethereum L1, and BNB Chain stablecoin wire-preflight compliance checks (live contract freeze bypassing java-tron #6523, post-freeze trap, OFAC SDN, address-poisoning dust guard, and supplier wallet continuity) via SKVerity API or MCP.
topics:
  - tron-usdt
  - stablecoin-compliance
  - wire-preflight
  - x402
  - kyb
---

# TRON & Multi-Chain Stablecoin Wire-Preflight (`SKVerity v3.4.2`)

Always execute a pre-send wire-preflight check **before** broadcasting any `TRC-20 USDT`, `ERC-20 USDT/USDC/RLUSD/PYUSD`, or `BEP-20` supplier payout.

## Why This Check Is Mandatory
1. Frozen `TRC-20 USDT` wallets **still accept incoming transfers** while blocking all outgoing transfers (`>$100M/yr` trapped).
2. Standard `isBlackListed(address)` calls on TRON can throw `NullPointerException` (`java-tron #6523`); SKVerity safely queries `getBlackListStatus(address)` + blacklist event logs.
3. Bridged `BSC-USD` on BNB Smart Chain lacks a native Tether blacklist method; SKVerity propagates Ethereum L1 Tether/Circle/Ripple blacklists + `BEP-702 CAS20` policies automatically.

## Endpoints & MCP Tools
- **Remote MCP (`POST https://api.skdatalabs.com/mcp`):**
  - `preflight_tron_evm_stablecoin_wire` (`wallet`, `chain`, `supplier`, `amountUsd`) -> `PASS | REVIEW | FAIL`
  - `detect_address_poisoning_dust` (`wallet`, `candidateRecipient`) -> blocks vanity lookalike clones
  - `audit_wallet_approvals_and_eip7702` (`wallet`, `chain`) -> detects `0xef0100` EOA delegations & unlimited allowances
  - `reconcile_stablecoin_accounting_csv` (`wallet`, `chain`) -> audit-ready JSON + CSV with dust removed
  - `redeem_web3_tx_for_api_key` (`chain`, `txHash`) -> headless `$5 / $29 / $99 / $299` `skv_live_...` key purchase (no email or browser required)
- **REST / x402 v2:** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=T...&supplier=VendorName` (`?sample=1` for `$0.00` preview).
