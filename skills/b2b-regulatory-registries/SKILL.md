---
name: b2b-regulatory-registries
description: "Query 46 official US, UK, EU, Canadian, and Australian government and statutory B2B registries including SEC EDGAR Form D, USDOT FMCSA, CMS NPPES NPI, FDA 510k, commercial building permits, USAspending GovCon, and regulated professional directories."
when-to-use: "b2b registry lookup, sec form d filings, fmcsa freight brokers, npi healthcare providers, fda 510k clearances, commercial building permits, federal government contractors, regulated european professionals"
argument-hint: "[registry name, industry, or jurisdiction filter]"
user-invocable: true
metadata:
  author: "SK Data Labs"
  short-description: "46 authoritative US, UK, EU, CA & AU government and statutory B2B registries"
  version: "2.6.0"
---

# B2B Regulatory & Government Registries Reference (`v2.6.0`)

Use the `skdatalabs-b2b` MCP server (`https://b2b.skdatalabs.com/mcp`) when looking up verified legal entities, statutory registrations, and public filing records across 46 primary government and accredited partner directories.

## Workflow
1. **Catalog Discovery**:
   - When the user has not specified an exact registry slug, call `browse_agent_data_store` first to inspect available US, UK, German, French, Dutch, Swiss, Canadian, Australian, and cloud-partner datasets along with filter parameters.
2. **Targeted Registry Query**:
   - **Capital Markets & Federal Awards (US)**: SEC EDGAR Form D private placement filings and `USAspending.gov` federal contract award recipients.
   - **Transportation, Healthcare, FDA & Municipal Permits (US)**: USDOT / FMCSA active licensed freight brokers and carriers; CMS NPPES National Provider Identifier (NPI) clinicians and organizations; FDA 510(k) device clearances; municipal commercial building permits.
   - **Regulated European & UK Directories**: UK SRA solicitors, FCA financial firms, ARB architects, BACP practitioners; German Steuerberater & Anwalt directories; French RGE certified contractors & Experts-Comptables; Dutch NOvA advocates; Swiss Doktor.ch medical directory.
   - **Enterprise Technology Ecosystems**: Accredited AWS, Microsoft, Cisco, SAP, Red Hat, and IBM partner directories.
3. **Result Handling**:
   - Return structured entity fields, primary registry identifiers (CIK, USDOT/MC, NPI, SRA/FCA number, SIRET), and official filing timestamps directly from the tool response without fabricating missing contact attributes.

## Security & Permission Scope
- **Read-Only Public Registry Access**: Communicates strictly with `https://b2b.skdatalabs.com/mcp` (`*.skdatalabs.com`). Queries public statutory filings and accredited directories only; never requests or accepts user private keys, passwords, or custodial credentials.
