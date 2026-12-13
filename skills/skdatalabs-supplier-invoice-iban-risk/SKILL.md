---
name: skdatalabs-supplier-invoice-iban-risk
description: "Stop BEC supplier invoice fraud, silent IBAN/wallet swaps & sanctioned vendors (v3.7.2). Validates ISO-13616 IBAN MOD-97, EU 27-state VIES VAT, Global GLEIF LEI Level-2 parents, France INSEE, SEC EDGAR & 26,342+ OFAC/CSL records with Cloudflare D1 vendor continuity & audit CSV export."
---

# SKVerity Supplier Invoice IBAN, EU VAT & Vendor KYB Gatekeeper (`v3.7.2`)

Verify supplier invoices and lock vendor payout baselines before releasing SEPA, SWIFT, ACH, or stablecoin wires.

## Live Interfaces
- **Invoice Risk API (`$0.06` x402 Base `USDC` / BNB `USD1` & `U`, or `Bearer skv_live_...`; `?sample=1` free):**
  `POST https://api.skdatalabs.com/v1/kyb/invoice-risk`
- **Supplier Continuity & Treasury Audit CSV:**
  `POST https://api.skdatalabs.com/v1/suppliers/register` | `GET https://api.skdatalabs.com/v1/treasury/evidence?format=csv`
- **Apify Batch Invoice Actor #46 (`v1.1`):** https://apify.com/skdatalabs/supplier-invoice-iban-vendor-kyb
- **1-Click Clay Shared Workbook:** https://app.clay.com/shared-workbook/share_0tpy4ba7t4h5nJAbywo
