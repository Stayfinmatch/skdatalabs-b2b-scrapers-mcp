---
name: kyb-sanctions-and-iban-preflight
description: "Verify supplier EU VIES VAT registrations, ISO-13616 IBAN MOD-97 checksums, GLEIF LEI records, OFAC/EU/UK/UN sanctions lists, and read-only 9-chain USDT/USDC smart-contract freeze states."
when-to-use: "eu vies vat validation, iban checksum check, ofac sanctions screening, supplier invoice kyb, stablecoin blacklist freeze check"
argument-hint: "[entity name, EU VAT number, IBAN, or payout wallet address]"
user-invocable: true
metadata:
  author: "SK Data Labs"
  short-description: "Supplier EU VIES VAT, IBAN, OFAC sanctions & 9-chain stablecoin freeze preflight"
  version: "2.6.0"
---

# Supplier KYB, Sanctions & Stablecoin Freeze Preflight (`v2.6.0`)

Use the `skverity-kyb` MCP server (`https://kyb.skdatalabs.com/mcp`) to validate counterparty tax identifiers, bank routing numbers, sanctions status, and public stablecoin payout address state before approving an invoice or treasury settlement.

## Verification Modules
1. **Tax, Entity & Bank Account Integrity**:
   - Validate cross-border EU VIES VAT registration status and registered legal entity names.
   - Verify `ISO-13616` IBAN `MOD-97` structure, country length rules, and GLEIF Legal Entity Identifier (`LEI`) records.
2. **Consolidated Sanctions Screening**:
   - Screen entity names and wallet addresses against consolidated OFAC SDN, EU, UK HM Treasury, and UN sanctions lists.
3. **Read-Only 9-Chain `USDT` / `USDC` Contract Freeze State**:
   - Inspect public on-chain blacklist, pause, and token-extension freeze flags (`isBlackListed`, `isFrozen`, SPL/`Token-2022` `FreezeAuthority` and `PermanentDelegate`) across Ethereum, TRON, Solana, Base, Arbitrum, Polygon, Optimism, Avalanche, and Celo.
4. **Structured Compliance Output**:
   - Report the returned `PASS`, `REVIEW`, or `BLOCK` status alongside the exact statutory or on-chain check results.

## Security & Permission Scope
- **Read-Only Compliance Verification**: Communicates strictly with `https://kyb.skdatalabs.com/mcp` (`*.skdatalabs.com`). Performs read-only registry and blockchain state inspections only; never signs transactions and never requests private keys or banking credentials.
