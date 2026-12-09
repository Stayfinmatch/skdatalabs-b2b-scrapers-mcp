---
name: institutional-kyb-compliance
description: Screen corporate counterparties & 0x crypto wallets against official US Treasury OFAC SDN, Consolidated Non-SDN, BIS/Trade.gov CSL (26,307+ entities & 127 sanction-flagged wallets), traverse GLEIF Level-2 Direct & Ultimate Parent ownership trees (OFAC 50% Rule), and verify EU 27-country VIES VAT, French INSEE/INPI SIREN/SIRET, GLEIF LEI, and US SEC EDGAR with WebCrypto SHA-256 provenance. Use for pre-payment sanctions gatekeeping, KYB onboarding, RWA compliance, and vendor verification.
---

# Institutional KYB & OFAC Level-2 Sanctions Gatekeeper (SK Data Labs v2.3.1)

Screen counterparties in real time across official US & EU government registries with cryptographic SHA-256 provenance (`_provenance.sha256PayloadHash`, Base ERC-8004 Verified Agent `#1234430`, `5.0/5.0` on-chain score).

## Option A — Zero-Install Remote MCP (`18` Tools over Streamable HTTP)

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

### Core Compliance MCP Tools
1. `screen_counterparty_sanctions_gatekeeper` — Instant `CLEAR | REVIEW | BLOCK` verdict screening company name, `lei`, `wallet` (`0x...`), `vat`, or `siret` against official US OFAC/Trade.gov lists (`26,307+` entities & `127` crypto wallets) + GLEIF Level-2 Direct/Ultimate Parent tree (OFAC 50% Rule).
2. `verify_company_kyb` — Single-registry verification (`vat`, `siret`, `lei`, `query`, `country`).
3. `full_kyb_due_diligence_report` — Parallel 4-registry KYB dossier (`VIES` + `INSEE` + `GLEIF` + `SEC EDGAR`) returning `0-100` `kybTrustScore`.

## Option B — Autonomous x402 v2 Base Mainnet USDC Endpoints (`eip155:8453`)
- **OFAC + GLEIF Level-2 Sanctions Gatekeeper (`$0.03 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/gatekeeper?query=Danone&country=FR`
  *(Confirmed BaseScan Settlement Proof: `0xced5389e15e1aa08a255761dc042307d9170aad783795eb6074d1a9bb8a0c681`)*
- **Single KYB Check (`$0.10 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/verify?vat=ATU18522105`
- **4-Registry Institutional KYB Dossier (`$0.25 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/full-report?query=Danone&country=FR`
