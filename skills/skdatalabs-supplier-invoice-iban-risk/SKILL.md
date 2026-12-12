---
name: skdatalabs-supplier-invoice-iban-risk
description: "CFO & Accounts Payable supplier invoice fraud gatekeeper. Batch verify ISO-13616 IBAN MOD-97, offshore bank-domicile mismatches, BEC bank-account swaps, EU 27-state VIES VAT, Global GLEIF LEI, France INSEE, SEC EDGAR & OFAC SDN with native Clay Webhook push."
---

# SKVerity Supplier Invoice IBAN, EU VIES VAT & Global Vendor KYB (`v3.5.2`)

Stop Business Email Compromise (BEC) invoice fraud, offshore IBAN swaps, and phantom vendors before releasing bank wires.

## Deterministic Checks (`PASS | REVIEW | FAIL`)
- **ISO-13616 IBAN MOD-97 & Country-Domicile Mismatch:** Catches invalid IBAN checksums and offshore bank-account redirections (e.g., FR vendor invoiced to CY/AE IBAN).
- **Persistent BEC Bank-Swap Memory:** Remembers each supplier's verified baseline IBAN and escalates silent account changes.
- **Official Government Registries:** Live EU 27-state VIES VAT validation, Global GLEIF LEI, France INSEE SIRENE, US SEC EDGAR, and OFAC SDN sanctions screening.

## Access Channels
- **x402 v2 Pay-Per-Call (Base CDP + PayAI, $0.05/call):** `GET https://api.skdatalabs.com/v1/kyb/invoice-risk?company=Siemens+AG&iban=DE89370400440532013000&vat=DE129274202` (add `&sample=1` for free `$0.00` test)
- **Apify Batch Actor #46 (`from $4.50 / 1,000`):** https://apify.com/skdatalabs/supplier-invoice-iban-vendor-kyb
- **1-Click Clay Webhook Workbook:** https://app.clay.com/shared-workbook/share_0tpy4ba7t4h5nJAbywo
- **Remote MCP & Docs:** https://api.skdatalabs.com/docs | https://skdatalabs.com/clay
