---
name: institutional-kyb-compliance
description: Verify European, US, and global corporate entities across official government registers (EU 27-country VIES VAT, French INSEE/INPI SIREN/SIRET & directors, Global GLEIF LEI, and US SEC EDGAR) with WebCrypto SHA-256 cryptographic provenance and a 0-100 KYB Trust Score. Use when an agent needs KYB onboarding, vendor risk verification, RWA counterparty checks, or VAT/LEI validation.
---

# Institutional KYB & Counterparty Verification (SK Data Labs)

Verify corporate entities in real time directly against 4 official government registries with zero local setup and cryptographic SHA-256 provenance (`_provenance.sha256PayloadHash`, ERC-8004 Agent `#1234430`).

## When to Use This Skill
- Validating a European Union counterparty's **EU VAT number** across all 27 member states (`VIES`).
- Inspecting a French company's **SIREN / SIRET**, active legal status, NAF code, directors (`dirigeants`), and reported financials (`INSEE / INPI`).
- Looking up a global **20-character ISO 17442 LEI** record across 2.7M+ institutional entities (`GLEIF`).
- Checking **US SEC EDGAR** regulatory filings (`10-K`, `Form D`, `Form C`, `Form ADV`) by company name or CIK.
- Producing a consolidated **0-100 KYB Trust Score** before executing a payment, RWA mint, procurement contract, or vendor onboarding step.

## Option A — Zero-Install Remote MCP Server (Free KYB Tools)

Connect any MCP-compatible client (Claude Code, Claude Desktop, Cursor, Windsurf, Codex, n8n) over Streamable HTTP:

```json
{
  "mcpServers": {
    "skdatalabs-kyb-b2b": {
      "type": "streamable-http",
      "url": "https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp"
    }
  }
}
```

### Primary MCP Tools
1. `verify_company_kyb` — Single-registry verification (`vat`, `siret`, `lei`, `query`, `country`).
2. `full_kyb_due_diligence_report` — Parallel 4-registry KYB dossier (`query` required, optional `vat`, `siret`, `lei`, `country`) returning `kybTrustScore` (`0-100`), `riskLevel` (`LOW` / `MEDIUM` / `UNVERIFIED`), and `_provenance`.

## Option B — Autonomous x402 Base Mainnet USDC API

For autonomous wallet-enabled agents (`@x402/fetch`, Coinbase AgentKit, Virtuals ACP, Olas):

- **Single KYB Check (`$0.10 USDC` on Base `eip155:8453`):**
  `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/verify?vat=ATU18522105`
- **4-Registry Institutional KYB Dossier (`$0.25 USDC` on Base `eip155:8453`):**
  `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/full-report?query=Danone&country=FR`
- **Verify Trust & On-Chain Settlement Proofs (Free):**
  `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/agent/proof`

## Verification Workflow
1. Prefer exact identifiers (`vat`, `lei`, `siret`) whenever available; fall back to legal `query` + 2-letter ISO `country`.
2. Check `kybTrustScore >= 70` (`LOW` risk, 2+ corroborated official registries) for automated approvals; route `35-69` (`MEDIUM`) to human review.
3. Log `_provenance.sha256PayloadHash` and `_provenance.verifiedAtUtc` in your compliance audit trail.
