---
name: cloud-and-funded-startups-b2b-leads
description: Source verified B2B decision-maker emails, direct phones, Authorized Officials, and LinkedIn URLs across 42 official government & enterprise partner registries (US Healthcare Clinics 7M+ NPI/OIG, USDOT FMCSA 4.54M Fleets, USAspending $779B/yr GovCon Winners, US New LLCs, SEC Form D Funded Startups, AWS, IBM, Red Hat, FedRAMP, Microsoft, Cisco, SAP, Fortinet, SEC RIAs & 26 UK/EU registers).
---

# SKVerity — 42-Registry Verified B2B Lead Intelligence (`v2.6.0` by SK Data Labs)

- **Remote MCP (`25` Tools):** `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp`
- **Local Stdio MCP (`30` Tools):** `npx -y skdatalabs-b2b-mcp`
- **x402 Base USDC Endpoints:**
  - `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/sample-leads?registry=us-healthcare-npi` (`$0.02` — 3 verified leads from any of 42 registries)
  - `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/federal-award-winners?agency=dod` (`$0.06` — recent US Federal Contract Award Winners)
  - `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/sec/form-d-daily?minAmountUsd=1000000` (`$0.10` — newly funded US startups w/ CEO emails)
  - `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/partners?source=microsoft&country=US` (`$0.12` — live 20-company Microsoft 374k+ / France 15M+ directory)
  - `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/leads?registry=aws&country=US&limit=50` (`$0.50` — 50-lead enriched batch = `$0.01/lead`)
- **Full 42-Registry Catalog:** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/registries` | `https://github.com/Stayfinmatch/skdatalabs-b2b-scrapers-mcp`
