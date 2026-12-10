---
name: supplier-invoice-iban-risk-check
description: Validate supplier invoices and vendor bank accounts BEFORE wire payment: checks ISO 13616 IBAN mathematical MOD-97 checksum, cross-verifies active corporate status across EU 27-country VIES VAT, GLEIF Global LEI & France INSEE, screens 26,340+ US OFAC SDN sanctions & crypto wallets, and flags cross-border IBAN bank country vs supplier domicile mismatches. Returns PASS, REVIEW, or BLOCK with WebCrypto SHA-256 citation.
---

# Supplier Invoice & IBAN Bank Account Risk Gate (`SKVerity v2.6.0`)

Use this playbook in **Accounts Payable (AP), Procurement, Vendor Onboarding, and Autonomous Treasury Agents** before releasing any wire transfer or USDC payment.

## Step-by-Step Agent Playbook
1. **Extract from Invoice**: `supplierName` (`query`), `vat` (EU VAT ID) or `lei` / `siret`, `iban` (bank account on invoice), and expected `country` (2-letter ISO code).
2. **Call `check_supplier_invoice_risk` (MCP) or `GET /v1/kyb/invoice-risk` (`$0.05 USDC` x402)**:
   - Remote Streamable-HTTP MCP (`0` keys): `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp` -> tool `check_supplier_invoice_risk`
   - Local Stdio MCP: `npx -y skdatalabs-b2b-mcp`
   - x402 Base Mainnet USDC (`$0.05`): `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/invoice-risk?query=Siemens&vat=DE123456789&iban=DE89370400440532013000&country=DE`
3. **Act Deterministically on `verdict`**:
   - `PASS` (`APPROVE_INVOICE_PAYMENT`): IBAN MOD-97 valid, supplier active in official government registry, bank country matches supplier domicile, 0 OFAC hits. Cite `_provenance.citation`.
   - `REVIEW` (`MANUAL_AP_VERIFICATION_REQUIRED`): Triggered by `IBAN_JURISDICTION_MISMATCH` (e.g. German supplier billing to an offshore IBAN) or `EU_VAT_INVALID_OR_INACTIVE`.
   - `BLOCK` (`HOLD_PAYMENT_IMMEDIATELY`): Triggered by `IBAN_CHECKSUM_INVALID` or `OFAC_SANCTIONS_MATCH`. Freeze payment immediately.
