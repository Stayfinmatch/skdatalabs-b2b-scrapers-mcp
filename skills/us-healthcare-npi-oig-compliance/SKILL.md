---
name: us-healthcare-npi-oig-compliance
description: "Verify or search 7,000,000+ US medical clinics, hospitals, dental groups, and physicians from official CMS NPPES NPI Registry v2.1 across all 50 US states & DC with HHS OIG LEIE exclusion and OFAC/CSL compliance checks."
---

# US Healthcare CMS NPPES NPI & HHS OIG Compliance (`SKVerity v3.7.2`)

Read-only provider verification and B2B directory search across the official US Centers for Medicare & Medicaid Services (CMS) NPPES v2.1 registry and HHS OIG exclusion list.

## Supported Interfaces
- **Remote HTTP MCP:** `https://api.skdatalabs.com/mcp` -> tool `verify_or_search_us_healthcare_npi`
- **Version-Pinned Stdio MCP Config:** `"command": "npx", "args": ["skdatalabs-b2b-mcp@1.9.0"]`
- **REST Endpoint (`$0.05` x402 / 1 API credit; `?sample=1` free preview):**
  `GET https://api.skdatalabs.com/v1/kyb/us-healthcare-npi?state=TX&specialty=Clinic&limit=10&sample=1`
- **Apify Storefront:** `https://apify.com/skdatalabs/us-healthcare-clinics-doctors-npi-oig-emails-scraper`

## Security & Permission Scope
- **Verified HTTPS Endpoint:** Communicates over HTTPS with `https://api.skdatalabs.com` (OpenAPI 3.1 schema at `https://api.skdatalabs.com/openapi.json`).
- **Local Environment Isolation:** Does not execute local shell scripts, install unpinned packages, modify local files, or read local credentials, cookies, or private keys.
- **Human Authorization Boundary:** Unauthenticated queries support `?sample=1` (`$0.00` read-only schema preview); authenticated or paid `x402` requests run only when explicitly configured and authorized by the user.
