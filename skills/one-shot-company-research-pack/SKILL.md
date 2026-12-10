---
name: one-shot-company-research-pack
description: Replace 5 sequential company lookup calls (saving 56% vs unbundled calls) with ONE parallel 1.5-second executive dossier combining GLEIF Global LEI + Level-2 Parent Ownership Tree, EU 27-country VIES VAT, France INSEE, US Multi-State Secretary of State filings, US SEC EDGAR & Form D Funding Rounds, US Treasury USAspending Federal Contract Wins ($), and OFAC SDN Sanctions.
---

# All-in-One 5-Source Parallel Company Research Dossier (`SKVerity v2.6.0`)

Autonomous research, VC, sales, and risk agents waste context tokens, latency, and `$0.41+` chaining 5 separate tools. Call **one unified endpoint (`$0.18`)** to synthesize 5 official government & regulatory sources in parallel.

## Single-Call Execution
- **Remote MCP (`0` keys):** `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp` -> tool `get_company_research_pack` (`query`, optional `country`, `vat`, `lei`, `siret`)
- **x402 Base Mainnet USDC (`$0.18` — saves 56% vs `$0.41` unbundled):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/research/company-pack?query=Danone&country=FR`

## Structured Output Sections Returned in 1 Call
- `executiveSummary`: `overallComplianceVerdict` (`CLEAR | REVIEW | BLOCK`), `kybTrustScore` (`0-100`), `matchedOfficialSources[]`, and bullet `highlights[]`.
- `corporateKybDossier`: GLEIF LEI, EU VIES VAT, France INSEE directors, US SEC EDGAR filings.
- `sanctionsAndOwnershipTree`: Direct & Ultimate Parent companies (OFAC 50% Rule) + 26,340-entity OFAC screening.
- `usStateRegistrations`, `secFormDFundingFilings` ($ raised), and `usFederalContractAwards` ($ prime awards).
- `_provenance`: SHA-256 hash, `confidence`, and ready-to-paste `citation`.
