---
name: cloud-and-funded-startups-b2b-leads
description: Source verified B2B companies, newly funded US startups (SEC Form D), and certified enterprise cloud/AI/cybersecurity partners (AWS, US FedRAMP, Red Hat OpenShift, IBM Partner Plus, Enterprise AI/FinOps, Microsoft, Cisco, SAP, Fortinet, Check Point, SEC RIAs, and 26 UK/EU/CA/AU regulated registers) enriched with live corporate emails, direct phones, and LinkedIn URLs. Use when building outbound lead lists, GTM channel maps, VC deal flow, or CRM enrichment workflows.
---

# 38-Registry B2B Lead Intelligence & SEC Form D Funded Startups (SK Data Labs)

Pull verified B2B decision-maker & corporate contact lists across **38 official government and enterprise partner registries** via Remote MCP, local zero-key `npx` MCP, n8n, or x402 Base Mainnet USDC.

## Connection Methods
1. **Remote Streamable-HTTP MCP:** `https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp`
2. **Local Zero-Key Stdio MCP (22 Tools):** `npx -y skdatalabs-b2b-mcp` *(set optional `APIFY_TOKEN` for custom multi-thousand-lead crawls)*
3. **x402 Base Mainnet USDC Endpoints (`eip155:8453`):**
   - **3-Lead Verified Sample (`$0.02 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/sample-leads?registry=aws&country=US`
   - **Daily Newly Funded US Startups — SEC Form D (`$0.10 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/sec/form-d-daily?minAmountUsd=1000000&limit=10`
   - **Full 50-Lead Enriched Batch (`$0.50 USDC` = `$0.01/lead`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/leads?registry=aws&country=US&limit=50&requireEmail=true`
