---
name: us-commercial-building-permits-leads
description: Pull newly issued $100K+ US commercial building, solar PV/battery, EV-charging, data-center electrical & HVAC permits across NYC, Chicago, Seattle, Austin, LA & SF enriched with verified General Contractor domains, B2B emails (estimating@, bids@, info@), phones & LinkedIn.
---

# US Commercial Building, Solar & HVAC Permits + Contractor Emails Playbook

Use this skill whenever an AI agent or B2B sales workflow needs **newly permitted US commercial construction projects, commercial solar/battery EPC installers, EV-charging contractors, or commercial HVAC/data-center MEP contractors** with ready-to-contact corporate emails (`estimating@`, `bids@`, `projects@`, `info@`) instead of raw uncontactable street addresses.

## Live MCP & API Endpoints
- **Apify Hosted MCP (Batch-Array Tool):** `https://mcp.apify.com/?actors=skdatalabs/us-commercial-building-permits-leads`
- **Apify Storefront & Task Presets:** `https://apify.com/skdatalabs/us-commercial-building-permits-leads`
- **npm Local MCP Server:** `npx -y skdatalabs-b2b-mcp` -> tool `search_us_commercial_building_permits`
- **SKVerity Pre-Payment Contractor KYB & IBAN Guard:** `https://api.skdatalabs.com/mcp` (`https://skdatalabs.com`)

## Recommended Batch Input Example
```json
{
  "cities": ["chicago", "seattle", "austin", "nyc", "los_angeles"],
  "tradeVerticals": ["SOLAR_PV_BATTERY", "HVAC_MECHANICAL", "COMMERCIAL_BUILD"],
  "minValuationUsd": 100000,
  "daysBack": 90,
  "enrichContractorContacts": true,
  "requireVerifiedEmail": true,
  "maxItems": 25
}
```
