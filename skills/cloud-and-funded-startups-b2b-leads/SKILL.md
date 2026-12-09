---
name: cloud-and-funded-startups-b2b-leads
description: Source verified B2B companies, newly funded US startups (SEC Form D), and certified enterprise cloud/AI/cybersecurity partners (AWS, US FedRAMP, Red Hat OpenShift, IBM Partner Plus, Enterprise AI/FinOps, Microsoft, Cisco, SAP, Fortinet, Check Point, SEC RIAs, and 26 UK/EU/CA/AU regulated registers) enriched with live corporate emails, direct phones, and LinkedIn URLs. Use when building outbound lead lists, GTM channel maps, VC deal flow, or CRM enrichment workflows.
---

# 38-Registry B2B Lead Intelligence & SEC Form D Funded Startups (SK Data Labs)

Pull verified B2B decision-maker & corporate contact lists across **38 official government and enterprise partner registries** via Remote MCP, local `npx` MCP, n8n, or x402 Base Mainnet USDC.

## Flagship High-Intent Registries (`registry` alias)
- `sec-form-d` — **US Newly Funded Startups & VC Funds (SEC Form D & C)** w/ `$ Raised`, CEO/Founder names & verified emails
- `aws` — **AWS Partner Network (APN)** Cloud, Bedrock GenAI & Security Partners (`10,000+` Global / `3,907` US)
- `fedramp` — **US FedRAMP Marketplace** Authorized & In-Process Cloud/AI Vendors & 3PAO Auditors (`950+`)
- `redhat` — **Red Hat Certified Ecosystem** OpenShift, Kubernetes & Cloud ISVs (`500+`)
- `ibm` — **IBM Partner Plus** Cloud, watsonx AI & Cybersecurity MSSPs (`2,865` Global / `488` MSSPs)
- `ai_finops` — **Enterprise AI, MLOps & FinOps Foundation Vendors** + Funding (`$`) (`1,000+`)
- `microsoft` (`374,780+`), `cisco` (`39,453`), `sap` (`15,000+` offices), `fortinet` (`10,000+`), `checkpoint` (`2,667`), `sec-ria` (`40,000+` US Investment Advisers `$100M+` AUM)
- Plus 26 UK, Germany, Switzerland, Austria, France, Spain, Italy, Netherlands, Ireland, Canada & Australia regulated professional directories (`GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/registries` for full catalog).

## Connection Methods

### 1. Zero-Install Remote MCP (`17` Tools over Streamable HTTP)
```json
{
  "mcpServers": {
    "skdatalabs-b2b": {
      "type": "streamable-http",
      "url": "https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp"
    }
  }
}
```
*(Optional: pass header `"Authorization": "Bearer apify_api_YOUR_TOKEN"` to run custom live multi-thousand-lead Apify crawls; omit for instant `<1s` warmed dataset batches.)*

### 2. Local Stdio MCP Server (npm)
```bash
APIFY_TOKEN=apify_api_YOUR_TOKEN npx -y skdatalabs-b2b-mcp
```

### 3. Autonomous x402 Base Mainnet USDC Endpoints (`eip155:8453`)
- **3-Lead Verified Sample (`$0.02 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/sample-leads?registry=aws&country=US`
- **Daily Newly Funded US Startups — SEC Form D (`$0.10 USDC`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/sec/form-d-daily?minAmountUsd=1000000&limit=10`
- **Full 50-Lead Enriched Batch (`$0.50 USDC` = `$0.01/lead`):** `GET https://sk-global-kyb-b2b-x402.injured187.workers.dev/v1/b2b/leads?registry=aws&country=US&limit=50&requireEmail=true`

### 4. n8n & Clay.com Automation
- **n8n Community Node:** `n8n-nodes-skdatalabs` (`v1.3.0`, all 38 registries)
- **Apify Storefront:** [https://apify.com/skdatalabs](https://apify.com/skdatalabs)
