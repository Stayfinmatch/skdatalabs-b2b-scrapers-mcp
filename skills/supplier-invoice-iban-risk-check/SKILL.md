---
name: supplier-invoice-iban-risk-check
description: "Validate supplier invoice IBAN checksums (ISO-13616 MOD-97), cross-border bank domicile mismatches, EU 27-country VIES VAT status, GLEIF LEI records, and 26,342+ OFAC/CSL entries via SKVerity v3.7.2."
---

# Supplier Invoice & IBAN Domicile Risk Check (`SKVerity v3.7.2`)

Evaluates vendor invoices across mathematical ISO-13616 `MOD-97` IBAN rules, official EU VIES VAT, Global GLEIF LEI, France INSEE, US SEC EDGAR, and US Consolidated Screening List (CSL) / OFAC SDN records.

## Supported Interfaces
- **Remote MCP:** `https://api.skdatalabs.com/mcp` -> tool `check_supplier_invoice_risk`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@2.0.0"]`
- **REST Endpoint (`$0.06` x402 / 1 API credit; `?sample=1` free preview):**
  `GET https://api.skdatalabs.com/v1/kyb/invoice-risk?query=Danone&iban=FR7630006000011234567890189&country=FR&sample=1`
- **Returned Fields:** `verdict` (`PASS | REVIEW | FAIL`), `ibanValidation`, `ibanCountryMismatch`, `verifiedRegistries`, `ofacScreening`, `checksCoverage`, and `_provenance` SHA-256 hash.

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
