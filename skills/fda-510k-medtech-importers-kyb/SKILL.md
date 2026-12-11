---
name: fda-510k-medtech-importers-kyb
description: Extract newly cleared US FDA 510(k) medical devices, FDA-registered US Initial Importers, Foreign Exporters & Contract Manufacturers stitched with FEI IDs, GLEIF/OFAC KYB verdicts, mandatory 21 CFR 807.40 US-Agent emails & verified corporate contacts.
---

# FDA 510(k) MedTech Clearances, US Importers & KYB Emails Playbook

Use this skill whenever an AI agent, GTM team, 3PL logistics provider, or compliance workflow needs **verified MedTech manufacturers, newly cleared FDA 510(k) devices, US Initial Importers, Foreign Exporters (DE, CH, IL, JP), or FDA device recall risk signals** complete with direct decision-maker/regulatory emails and sanctions KYB.

## Live MCP & API Endpoints
- **Apify Hosted MCP (Batch-Array Tool):** `https://mcp.apify.com/?actors=skdatalabs/fda-510k-medtech-clearances-kyb`
- **Apify Storefront & Task Presets:** `https://apify.com/skdatalabs/fda-510k-medtech-clearances-kyb`
- **npm Local MCP Server:** `npx -y skdatalabs-b2b-mcp` -> tool `search_fda_510k_medtech_importers`
- **SKVerity Pre-Payment KYB & IBAN Swap Guard:** `https://api.skdatalabs.com/mcp` (`https://skdatalabs.com`)

## Recommended Batch Input Example
```json
{
  "mode": "clearances_510k",
  "queries": ["surgical", "ultrasound", "catheter"],
  "daysBack": 180,
  "enrichSupplyChainEstablishments": true,
  "verifyKybAndSanctions": true,
  "enrichWebsitesAndEmails": true,
  "requireVerifiedEmail": true,
  "maxItems": 25
}
```
