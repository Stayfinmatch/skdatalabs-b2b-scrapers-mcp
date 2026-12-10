---
name: daily-b2b-delta-monitors
description: Run scheduled cron or heartbeat monitors (`since_hours=24` or `48`) for newly registered US LLCs & Corporations (15M+ Socrata SOS pool), newly funded US startups (SEC Form D), newly awarded US Federal Contract Winners ($779B/yr USAspending), and newly authorized USDOT FMCSA Trucking Carriers (4.54M pool) with verified decision-maker emails and SHA-256 provenance.
---

# Continuous / Delta B2B & Compliance Monitors (`since_hours` Playbook · `SKVerity v2.6.0`)

Designed for **scheduled agents, cron jobs, n8n workflows, and daily VC / sales triggers** that need *only fresh changes from the last N hours* rather than static dumps.

## Standardized `since_hours` Delta Endpoints (`https://sk-global-kyb-b2b-x402.injured187.workers.dev`)
1. **Newly Formed US LLCs & Corporations (`since_hours=24` · `$0.05` x402 / MCP `verify_or_discover_us_state_businesses`):**
   `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/us-new-businesses?state=CT&since_hours=48&requireEmail=true&limit=15`
2. **Newly Awarded US Federal Contractors (`since_hours=72` · `$0.06` x402 / MCP `search_us_federal_contract_winners`):**
   `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/federal-award-winners?agency=dod&since_hours=72&minAmountUsd=100000&limit=15`
3. **New USDOT FMCSA Trucking Authorities (`since_hours=24` · `$0.05` x402 / MCP `verify_or_search_usdot_trucking_carriers`):**
   `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/kyb/usdot-carrier?mode=new_authorities&state=TX&since_hours=48&requireEmail=true&limit=15`
4. **Daily Newly Funded US Startups — SEC Form D (`$0.10` x402 / MCP `search_us_newly_funded_startups_form_d`):**
   `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/sec/form-d-daily?minAmountUsd=1000000&limit=15`

Every response includes `deltaWindow.cutoffUtc` for stateful deduplication across runs and `_provenance.citation` for verified source attribution.
