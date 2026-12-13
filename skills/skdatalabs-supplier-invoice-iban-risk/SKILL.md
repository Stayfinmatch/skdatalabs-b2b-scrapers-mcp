---
name: skdatalabs-supplier-invoice-iban-risk
description: "Read-only supplier invoice IBAN, EU 27-state VIES VAT, Global GLEIF LEI, France INSEE, US SEC EDGAR, and OFAC/CSL sanctions verification (SKVerity v3.7.2) with supplier IBAN continuity checks."
---

# SKVerity Supplier Invoice IBAN, EU VAT & Vendor KYB (`v3.7.2`)

Use this reference to validate supplier invoices for ISO-13616 `MOD-97` IBAN integrity, bank-country vs. corporate-domicile alignment, active tax/corporate registration, and sanctions status before human payout approval.

## Supported Interfaces
- **Streamable HTTP Remote MCP:** `https://api.skdatalabs.com/mcp` -> tool `check_supplier_invoice_risk`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.8.0"]`
- **REST Endpoint (`$0.06` x402 / 1 API credit; `?sample=1` free read-only preview):**
  `GET https://api.skdatalabs.com/v1/kyb/invoice-risk?query=Siemens+AG&iban=DE89370400440532013000&vat=DE129274202&sample=1`
- **Batch CSV Actor on Apify Store (`v1.1`):** `https://apify.com/skdatalabs/supplier-invoice-iban-vendor-kyb`
- **Clay Shared Workbook Template:** `https://app.clay.com/shared-workbook/share_0tpy4ba7t4h5nJAbywo`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
