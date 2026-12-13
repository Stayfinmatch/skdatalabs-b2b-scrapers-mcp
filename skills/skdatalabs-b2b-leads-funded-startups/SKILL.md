---
name: skdatalabs-b2b-leads-funded-startups
description: "Unified reference for SK Data Labs (46 official government & enterprise B2B registries, 10 Clay Shared Workbooks) and SKVerity v3.7.2 (21 corporate KYB & pre-payment compliance endpoints, 36 Remote MCP tools)."
---

# SK Data Labs (46 Official B2B Registries) & SKVerity `v3.7.2` Catalog

Provides structured B2B entity intelligence and pre-payment KYB compliance data over verified HTTPS endpoints.

## Product Suites
1. **SKVerity Corporate KYB & Payment Compliance (`https://api.skdatalabs.com`):**
   - Pre-payment checks: `/v1/kyb/payment-firewall` (`$0.16`), `/v1/kyb/wire-preflight` (`$0.14`), `/v1/kyb/invoice-risk` (`$0.06`), `/v1/kyb/gatekeeper` (`$0.06`), `/v1/kyb/sanctions-check` (`$0.01`), `/v1/accounting/stablecoin-reconcile` (`$0.22`).
   - Supplier continuity & audit logs: `POST /v1/suppliers/register`, `GET /v1/suppliers/history`, `GET /v1/treasury/evidence?format=csv`.
2. **SK Data Labs B2B Registry Intelligence (`46` Official Registries):**
   - Discovery catalog (`$0.00`): `GET https://api.skdatalabs.com/v1/b2b/registries`
   - B2B endpoints: `/v1/b2b/sample-leads` (`$0.02`), `/v1/b2b/federal-award-winners` (`$0.08`), `/v1/sec/form-d-daily` (`$0.10`), `/v1/b2b/partners` (`$0.12`), `/v1/research/company-pack` (`$0.16`), `/v1/b2b/leads` (`$0.18`).
   - Remote MCP (`36` tools): `https://api.skdatalabs.com/mcp` | Version-pinned stdio MCP: `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.8.0"]`
   - Clay Templates Hub: `https://skdatalabs.com/clay` | Apify Storefront: `https://apify.com/skdatalabs`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
