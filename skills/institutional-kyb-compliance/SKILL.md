---
name: institutional-kyb-compliance
description: Screen corporate counterparties & 0x crypto wallets against US Treasury OFAC SDN, Non-SDN & Trade.gov CSL (26,340+ entities & 127 sanction-flagged wallets), traverse GLEIF Level-2 Direct & Ultimate Parent ownership trees (OFAC 50% Rule), validate supplier IBAN invoices (MOD-97), verify Hyperliquid HIP-3 markets/wallets, and check EU 27-country VIES VAT, French INSEE, GLEIF LEI, US SOS & CMS NPPES Healthcare NPI with WebCrypto SHA-256 citations.
---

# SKVerity — Global KYB & B2B Compliance Suite (`v2.6.0` by SK Data Labs)

Attested by Base ERC-8004 Verified Agent **`#1234430` (`SKVerity — Global KYB & B2B`)**.

## Zero-Key Remote MCP (`25` Tools) & Local Stdio (`30` Combined Tools)
- Remote HTTP MCP: `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp`
- Local Stdio MCP: `npx -y skdatalabs-b2b-mcp`

## Core Compliance & KYB x402 Endpoints (`eip155:8453` Base USDC)
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/gatekeeper` (`$0.05`) — OFAC SDN + Trade.gov CSL + GLEIF Level-2 Parent Ownership (`CLEAR | REVIEW | BLOCK`)
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/invoice-risk` (`$0.05`) — ISO 13616 IBAN MOD-97 + EU VIES/GLEIF domicile match + OFAC check (`PASS | REVIEW | BLOCK`)
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/hyperliquid-hip3` (`$0.05`) — Hyperliquid HIP-3 TradFi/Pre-IPO market, builder & 0x wallet KYB + SEC/GLEIF (`PASS | REVIEW | BLOCK`)
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/us-healthcare-npi` (`$0.05`) — 7M+ US CMS NPPES Clinics & Doctors + compliance screening
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/us-new-businesses` (`$0.05`) — 15M+ US Multi-State Secretary of State corporate records
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/usdot-carrier` (`$0.05`) — 4.54M USDOT FMCSA Trucking & Freight Broker authority check
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/verify` (`$0.08`) & `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/full-report` (`$0.15`)
- `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/research/company-pack` (`$0.18`) — All-in-One 5-source parallel executive dossier
