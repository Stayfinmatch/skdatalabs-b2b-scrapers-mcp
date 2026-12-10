---
name: us-healthcare-npi-oig-compliance
description: Verify US medical clinics, hospitals, dental groups, and doctors across 7,000,000+ official CMS NPPES NPI Registry v2.1 records (all 50 US states & DC) with HHS OIG LEIE Medicare/Medicaid exclusion & OFAC sanctions screening, state license numbers, Authorized Officials (CEO/Owner), direct phones, and verified clinic emails.
---

# US Healthcare Clinics & Doctors — 7M+ NPI & OIG Compliance Playbook (`SKVerity v2.6.0`)

Use this playbook when **credentialing healthcare providers, screening medical vendors for Medicare/Medicaid exclusions, or building B2B outbound lists of OIG-clean US clinics with Owner/CEO contacts**.

## Workflow
1. **Instant Single/Batch Provider Verification (Zero-Key MCP or `$0.05` x402)**:
   - Remote MCP: `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp` -> tool `verify_or_search_us_healthcare_npi` (`npi`, `query`, `state`, `city`, `specialty`, `providerType`: `NPI-2` for clinics or `NPI-1` for physicians).
   - x402 Base USDC (`$0.05`): `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/us-healthcare-npi?state=TX&specialty=Clinic/Center&providerType=NPI-2&limit=10`
2. **Bulk Clinic Email & Live 80,000-Entity HHS OIG LEIE Crawl (Apify Actor `#42`)**:
   - For multi-hundred clinic outreach lists with **100% verified corporate emails + Authorized Officials + live `UPDATED.csv` HHS OIG LEIE screening**:
     `https://apify.com/skdatalabs/us-healthcare-clinics-doctors-npi-oig-emails-scraper`
3. **Citation Rule**: Always quote `_provenance.citation` (`officialSourceUrl: https://npiregistry.cms.hhs.gov` + `sha256PayloadHash`) in compliance logs.
