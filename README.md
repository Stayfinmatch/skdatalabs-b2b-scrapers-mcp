<!-- AGENT_SKILLS_START -->
## Remote MCP (`22` Zero-Key Tools), Open Agent Skills (`skills.sh` & ClawHub) & x402 v2 Gateways (`v2.3.2`)

Connect **Claude Desktop, Claude Code, Cursor, Windsurf, VS Code Copilot, OpenClaw, or n8n** with zero API keys:

```bash
# Option 1 — Remote Streamable-HTTP MCP (Zero Install):
claude mcp add --transport http skdatalabs-kyb-b2b https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp
claude mcp add --transport http skdatalabs-quant https://polymarket-intel-x402.injured187.workers.dev/mcp

# Option 2 — Local Zero-Key Unified 22-Tool Stdio MCP (npm v1.4.1):
npx -y skdatalabs-b2b-mcp

# Option 3 — Install All 3 Open Agent Skills (skills.sh & OpenClaw ClawHub):
npx skills add Stayfinmatch/skdatalabs-b2b-scrapers-mcp
```

### Live x402 v2 Base Mainnet USDC Gateways (WebCrypto SHA-256 `_provenance` + ERC-8004 Verified)
- **Agent `#1234430` — Global KYB, OFAC Sanctions Gatekeeper & 38 B2B Registries (`https://sk-global-kyb-b2b-x402.injured187.workers.dev`):**
  - `GET /v1/kyb/gatekeeper` (`$0.03 USDC`) — Official US OFAC SDN + Non-SDN + Trade.gov CSL (`26,307+` entities & `127` crypto wallets) + GLEIF Level-2 Direct/Ultimate Parent ownership tree (`CLEAR | REVIEW | BLOCK`)
  - `GET /v1/b2b/sample-leads` (`$0.02 USDC`) — 3 verified B2B leads w/ emails & phones across any of 38 official registries
  - `GET /v1/sec/form-d-daily` (`$0.10 USDC`) — Daily newly funded US startups (SEC Form D) w/ CEO/Founder emails
  - `GET /v1/kyb/verify` (`$0.10 USDC`) & `GET /v1/kyb/full-report` (`$0.25 USDC`) — EU VIES VAT, France INSEE, GLEIF LEI & US SEC EDGAR
  - `GET /v1/b2b/leads` (`$0.50 USDC`) — 50-lead enriched B2B batch (`$0.01/lead`)
- **Agent `#1234420` — Polymarket/Kalshi Arbitrage & Multi-Chain Token RugCheck Pro (`https://polymarket-intel-x402.injured187.workers.dev`):**
  - `GET /v1/crypto/token-risk` (`$0.01 USDC`) — Multi-chain EVM & Solana Token RugCheck & Honeypot verdict (GoPlus + Honeypot.is + RugCheck.xyz + DexScreener)
  - `GET /v1/prediction-markets/top-arb` (`$0.005 USDC`) & `GET /v1/prediction-markets/arbitrage` (`$0.01 USDC`) — Live Polymarket vs Kalshi spreads
  - `GET /v1/polymarket/alpha-movers` (`$0.005 USDC`) & `GET /v1/polymarket/orderbook-edge` (`$0.005 USDC`) — 5m/15m CLOB momentum & L2 slippage
<!-- AGENT_SKILLS_END -->

# US, Global & European B2B Lead Generation Scrapers, MCP Server & Clay / n8n Pipelines (38 Live Registries)

Official open integration hub for **[SK Data Labs](https://apify.com/skdatalabs)** — **38 high-precision, zero-proxy B2B lead generation APIs** built directly on official enterprise partner directories (**Microsoft, Cisco, SAP, Fortinet, Check Point**), **US SEC EDGAR filings (`Form D`, `Form C`, `Form ADV`)**, and **licensed European, Canadian & Australian government registries**.

Every scraper exports clean **CSV, Excel, or JSON** enriched with verified **Corporate & Executive Emails, Direct Phones, and LinkedIn Company/Founder URLs** — ready for **Clay.com**, **Smartlead**, **Instantly**, **n8n** (`n8n-nodes-skdatalabs`), **Make**, and **Claude / Cursor / VS Code MCP** (`npx -y skdatalabs-b2b-mcp`).

> **Free Starter Credit:** **[Create a free Apify account ($5/month free compute credit included)](https://console.apify.com/sign-up)** to run any of the 38 scrapers via Web UI, REST API, Clay, n8n, or MCP.

<!-- CLAY_WORKBOOKS_8_START -->
## ⚡ 1-Click Clay.com Automated Outbound Workbooks (8 Free GTM Templates)

Clone any of our **8 pre-wired Clay.com GTM tables** in 1 click — pre-loaded with verified sample rows from official enterprise partner portals, SEC filings, and UK/EU regulated directories:

| Target B2B Market | Automated Clay Enrichment & Signal Flow | 1-Click Clay Template |
|---|---|---|
| **Enterprise Cloud & AI Partners (AWS · IBM · Red Hat)** *(NEW)* | 3-Tab Ecosystem Combo (`AWS APN` + `IBM Partner Plus` + `Red Hat OpenShift`) -> Verified Corporate Emails, LinkedIn & Live AI Cold Email Openers | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsgz9V4wsqKNXDhxS)** |
| **US FedRAMP Authorized Cloud Vendors & 3PAO Auditors** *(NEW)* | 950+ FedRAMP Authorized & In-Process Cloud/AI Vendors, Accredited 3PAO Security Assessors & Advisors -> Named Federal POC Emails, Phones & SAM.gov UEIs | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsh89jUEGJ2jm7x7s)** |
| **Venture-Funded Enterprise AI, MLOps & FinOps Vendors ($1M+)** *(NEW)* | 1,000+ Linux Foundation AI & Data, FinOps, PyTorch & Confidential AI Vendors -> Venture Funding ($M/$B), Corporate Emails, GitHub & LinkedIn | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpshobpxYF8rVM9YEb)** |
| **UK & Germany Regulated High-Ticket B2B (Law · Finance · Audit)** *(NEW)* | 3-Tab Regulated Combo (`UK SRA Law Firms 200k+` + `UK FCA Financial Advisers 28k+` + `Germany WPK Public Auditors 21k+`) -> Direct Partner & Firm Emails | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsip6poMgYVBDeS4m)** |
| **Newly Funded US Startups (SEC Form D Daily Filings)** | Daily US SEC EDGAR Form D Venture & AI/Biotech Filings -> Exact `$ Raised` + Named CEO / Founder & Verified Corporate Emails | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpq3zrRxpzJ4ReMEdu)** |
| **US SEC Investment Advisers & Family Offices ($100M+ AUM)** | 40,000+ SEC Form ADV Registered Investment Advisers & Wealth Managers -> Regulatory AUM ($), CCO / Principal Emails & LinkedIn | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpq4s5ciyCEkJU5QED)** |
| **420K+ Cybersecurity, Networking & IT MSP Channel** | Multi-Vendor Channel (`Microsoft 374k+` · `Cisco 39.4k` · `Fortinet 10k+` · `Check Point 2.6k`) -> Verified MSSP/MSP Corporate & Exec Emails | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpqerepePazJkJdWNP)** |
| **Enterprise SAP PartnerEdge Cloud ERP & AI Integrators** | 3,622 SAP PartnerEdge HQ Firms (`15,000+` Regional Offices) -> Certified SAP Consultant Counts, Platinum/Gold Tiers & Corporate Emails | **[Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpqf483AAYrhb8Wmc9)** |
<!-- CLAY_WORKBOOKS_8_END -->

## 🇺🇸 🌍 Flagship Enterprise Cloud, AI, Cybersecurity, GovTech & Venture Scrapers (12 Flagships)

| Ecosystem / Regulator | Official Coverage & Scale | Enriched B2B Intelligence | Run on Apify |
|---|---|---|---|
| **AWS Partner Network (APN)** | **`10,000+` Global / `3,907` US** Consulting, MSP, Cloud Security & Bedrock GenAI Partners | Verified Corporate Emails, Direct HQ Phones, LinkedIn URLs, AWS Certifications, Competencies & Customer Launches | **[Launch Actor](https://apify.com/skdatalabs/aws-partner-network-cloud-ai-security-partners-emails-scraper)** |
| **IBM Partner Plus Directory** | **`2,865` Global / `488` Cybersecurity MSSPs** & `watsonx` AI System Integrators | Verified Corporate Emails, Direct HQ Phones, LinkedIn URLs, `Platinum`/`Gold` Tiers, `watsonx`, `Guardium` & `QRadar` | **[Launch Actor](https://apify.com/skdatalabs/ibm-partner-plus-cloud-ai-cybersecurity-partners-emails-scraper)** |
| **Red Hat Certified Ecosystem** | **`500+` Enterprise ISVs** (`41,900+` Certified OpenShift Operator Bundles & RHEL Containers) | Verified Corporate Emails, Direct Phones, LinkedIn URLs, Certified OpenShift Operator & Container Repo Counts | **[Launch Actor](https://apify.com/skdatalabs/redhat-certified-openshift-cloud-partners-emails-scraper)** |
| **US FedRAMP Marketplace** | **`950+` Authorized & In-Process** Cloud/AI Vendors, Accredited **3PAO Auditors** & Advisors | **Named Federal POC Emails & Phones**, `SAM.gov UEI`, Impact Level (`High`/`Moderate`), Agency ATOs & LinkedIn | **[Launch Actor](https://apify.com/skdatalabs/fedramp-cloud-vendors-3pao-auditors-advisors-emails-scraper)** |
| **Enterprise AI, MLOps & FinOps** | **`1,000+` Linux Foundation AI & Data, FinOps, PyTorch & Confidential AI** Vendors | **Venture Funding (`$M/$B`)**, Verified Corporate Emails, Direct Phones, LinkedIn, GitHub, Crunchbase & HQ Geo | **[Launch Actor](https://apify.com/skdatalabs/enterprise-ai-mlops-finops-vendors-funding-emails-scraper)** |
| **Microsoft Partner Network** | **`374,780+` Global / `26,630+` US** Cloud, AI, Copilot, MSP & Security Partners | Verified Corporate Emails, Direct Phones, LinkedIn Company URLs, `MSP` / `Security` / `AI & Data` badges | **[Launch Actor](https://apify.com/skdatalabs/microsoft-solutions-partners-cybersecurity-msp-scraper)** |
| **Cisco Partner Locator** | **`39,453` Global / `7,762` US / `1,553` UK** Networking, Cloud, AI & Security Partners | Verified Corporate Emails, Direct HQ Phones, LinkedIn URLs, `Global Gold` / `Gold` / `Premier` / `MSP` badges | **[Launch Actor](https://apify.com/skdatalabs/cisco-networking-ai-security-partners-emails-scraper)** |
| **SAP PartnerEdge Finder** | **`3,622` HQ Firms (`714+` US) / `15,000+` Regional Country Subsidiaries** | Verified Corporate Emails, Phones, Exact Certified SAP Consultant Counts, `PLATINUM`/`GOLD`, `RISE` & `Business AI` | **[Launch Actor](https://apify.com/skdatalabs/sap-partneredge-cloud-erp-ai-partners-emails-scraper)** |
| **Fortinet Partner Directory** | **`10,000+` Global (`348+` US)** Cybersecurity, SASE, SD-WAN, SOC & MSSP Partners | Verified Corporate Emails, Direct HQ Phones, LinkedIn URLs, `Expert` / `Advanced` Tiers & `MSSP` flags | **[Launch Actor](https://apify.com/skdatalabs/fortinet-cybersecurity-mssp-partners-emails-scraper)** |
| **Check Point Partner Locator** | **`2,667` Global (`344` USA)** Cybersecurity, CloudGuard & Firewall MSSPs | **86.9% Direct Named Executive Portal Emails** + Website Emails, Phones, LinkedIn, `Elite`/`Premier`/`Advanced` | **[Launch Actor](https://apify.com/skdatalabs/checkpoint-cybersecurity-mssp-partners-emails-scraper)** |
| **US SEC EDGAR Form D & C** | **`40,000+/yr`** Newly Funded US AI, Tech, Biotech Startups & New VC/PE Funds | Exact `$ Raised`, Filing Date, **Named CEO / Founder / Managing Partner**, Verified Corporate Emails & Phones | **[Launch Actor](https://apify.com/skdatalabs/us-newly-funded-startups-sec-form-d-emails-scraper)** |
| **US SEC Form ADV / IAPD** | **`40,000+`** Registered Investment Advisers (RIAs), Family Offices & Wealth Managers | Regulatory AUM (`$`), HNW Clients, Private Fund flags, Verified Corporate Emails, Phones & LinkedIn URLs | **[Launch Actor](https://apify.com/skdatalabs/us-sec-investment-advisers-ria-scraper)** |

## 🇬🇧 United Kingdom & 🇮🇪 Ireland Regulated B2B Directories (8 Registries)

| Country | Official Registry & Volume | Key B2B Data Fields | Apify Actor |
|---|---|---|---|
| 🇬🇧 UK | **Solicitors & Law Firms (SRA Register — 200k+)** | Direct emails, phones, websites, SRA ID, Companies House, staff count | [Launch](https://apify.com/skdatalabs/uk-solicitors-law-firms-scraper-sra-register) |
| 🇬🇧 UK | **Pharmacies & Pharmacists (GPhC Register — 100k+)** | 14k+ pharmacies, 75k+ pharmacists, GPhC IDs, addresses, postcodes | [Launch](https://apify.com/skdatalabs/uk-pharmacies-pharmacists-scraper-gphc-register-100k) |
| 🇬🇧 UK | **Financial Advisers & Mortgage Brokers (VouchedFor — 28k+)** | FCA-vetted IFAs, wealth managers, phones, ratings & portfolio criteria | [Launch](https://apify.com/skdatalabs/uk-financial-advisers-mortgage-brokers-scraper-vouchedfor) |
| 🇬🇧 UK | **TrustMark Builders & Tradespeople (14k+)** | Government-endorsed UK contractors, TMLN licences, phones, websites & emails | [Launch](https://apify.com/skdatalabs/uk-trustmark-builders-tradespeople-scraper-15-000-firms) |
| 🇬🇧 UK | **Estate & Letting Agents (Propertymark)** | Accredited UK estate & letting agencies, offices & contacts | [Launch](https://apify.com/skdatalabs/uk-estate-agents-propertymark-scraper) |
| 🇬🇧 UK | **Architects Register (ARB)** | Official UK Architects Registration Board directory | [Launch](https://apify.com/skdatalabs/uk-architects-register-arb-scraper) |
| 🇬🇧 UK | **Therapists & Counsellors (BACP)** | Accredited UK therapists & counselling practices | [Launch](https://apify.com/skdatalabs/uk-therapists-bacp-directory-scraper) |
| 🇮🇪 Ireland | **Solicitors & Law Firms (Law Society — 12k+)** | Direct & firm emails, phones, websites, Eircodes & PII insurance | [Launch](https://apify.com/skdatalabs/ireland-solicitors-law-firms-scraper-law-society-12k) |

## 🇩🇪 🇨🇭 🇦🇹 DACH Region (Germany, Switzerland, Austria — 10 Registries)

| Country | Official Registry & Volume | Key B2B Data Fields | Apify Actor |
|---|---|---|---|
| 🇩🇪 Germany | **Doctors, Dentists & Specialists (530k+)** | Specialties, phones, emails, websites, insurance (GKV/PKV), PLZ & GPS | [Launch](https://apify.com/skdatalabs/germany-doctors-dentists-specialists-scraper-530k) |
| 🇩🇪 Germany | **Auditors & Audit Firms (WPK Register — 21k+)** | Direct emails, phones, websites, managing directors & WPK ID | [Launch](https://apify.com/skdatalabs/germany-auditors-audit-firms-scraper-wpk-register-21k) |
| 🇩🇪 Germany | **Lawyers & Law Firms (DAV Anwaltauskunft)** | German Bar Association licensed attorneys & law firms | [Launch](https://apify.com/skdatalabs/anwaltauskunft-de-german-lawyers-scraper) |
| 🇩🇪 Germany | **Tax Advisors (Steuerberater.de)** | Certified German tax advisors (*Steuerberater*) & firms | [Launch](https://apify.com/skdatalabs/steuerberater-de-scraper) |
| 🇨🇭 Switzerland | **Licensed Doctors, Dentists & Pharmacies (MedReg / BetReg — 115k+)** | GLN codes, cantonal BAB licences, `.ch` website & email enrichment | [Launch](https://apify.com/skdatalabs/switzerland-medreg-doctors-pharmacies-scraper) |
| 🇨🇭 Switzerland | **Lawyers & Law Firms (SAV/FSA Bar — 11k+)** | Personal & firm emails, +41 phones, websites, cantons & languages | [Launch](https://apify.com/skdatalabs/switzerland-lawyers-law-firms-scraper-sav-fsa-11k) |
| 🇨🇭 Switzerland | **Doctors & Clinics (Doktor.ch)** | Swiss medical practices, clinics & specialists | [Launch](https://apify.com/skdatalabs/doktor-ch-swiss-doctors-scraper) |
| 🇦🇹 Austria | **Vienna Doctors & Clinics (Praxisplan — 14k+)** | Direct emails, phones, websites, specialties & PLZ | [Launch](https://apify.com/skdatalabs/austria-vienna-doctors-clinics-scraper-praxisplan-14k) |
| 🇦🇹 Austria | **Lawyers & Law Firms (ÖRAK Bar — 7k+)** | 100% direct emails, phones, websites, ADVM codes & practice areas | [Launch](https://apify.com/skdatalabs/austria-lawyers-law-firms-scraper-orak-bar-register) |
| 🇦🇹 Austria | **Tax Advisors & Auditors (KSW — 13k+)** | Official *Kammer der Steuerberater und Wirtschaftsprüfer* registry | [Launch](https://apify.com/skdatalabs/austria-ksw-tax-advisors-scraper) |

## 🇫🇷 🇪🇸 🇮🇹 🇳🇱 🇨🇦 🇦🇺 EU, Canada & Australia (8 Registries)

| Country | Official Registry & Volume | Key B2B Data Fields | Apify Actor |
|---|---|---|---|
| 🇫🇷 France | **RGE Solar, Heat Pump & Renovation Installers (60k+)** | SIRET-deduplicated contractors, direct emails, phones & certificates | [Launch](https://apify.com/skdatalabs/france-rge-installers-scraper-solar-heat-pumps-renovation) |
| 🇫🇷 France | **Certified Accountants (OEC — 31k+)** | Official accounting firms, phones, emails, websites & LinkedIn | [Launch](https://apify.com/skdatalabs/france-experts-comptables-scraper) |
| 🇪🇸 Spain | **Insurance Brokers & Agencies (DGSFP — 50k+)** | CIF/NIF tax IDs, registration keys, addresses, provinces & websites | [Launch](https://apify.com/skdatalabs/spain-insurance-brokers-agencies-scraper-dgsfp-50k) |
| 🇮🇹 Italy | **Financial Agents & Credit Brokers (OAM — 10k+)** | Certified PEC emails, CEO / legal representative & Partita IVA | [Launch](https://apify.com/skdatalabs/italy-financial-agents-credit-brokers-scraper-oam-10k) |
| 🇳🇱 Netherlands | **Lawyers & Law Firms (NOvA Bar)** | Dutch *Advocaten* & *Kantoren* with direct emails, phones & websites | [Launch](https://apify.com/skdatalabs/netherlands-lawyers-law-firms-scraper-nova-bar) |
| 🇨🇦 Canada (ON) | **Ontario Lawyers & Paralegals (LSO — 73k+)** | Law firm names, direct corporate emails, phones & postal codes | [Launch](https://apify.com/skdatalabs/canada-ontario-lawyers-paralegals-scraper-lso-73k) |
| 🇨🇦 Canada (BC) | **BC Lawyers & Law Firms (LSBC — 14.5k+)** | Law firms, phones, published emails, addresses & status | [Launch](https://apify.com/skdatalabs/canada-bc-lawyers-law-firms-scraper-lsbc-14-5k) |
| 🇦🇺 Australia | **Registered Tax & BAS Agents (TPB — 60k+)** | Australian Government TPB register, trading names, postcodes & states | [Launch](https://apify.com/skdatalabs/australia-tax-bas-agents-scraper-tpb-public-register-60k) |

## Quickstart for Claude Desktop, Cursor, VS Code & MCP Agents (`skdatalabs-b2b-mcp`)

Includes **14 dedicated AI Agent tools** (`search_microsoft_partners`, `search_cisco_partners`, `search_sap_partners`, `search_fortinet_partners`, `search_checkpoint_partners`, `search_us_newly_funded_startups_form_d`, `search_us_sec_rias`, `run_b2b_registry_scraper`, `list_b2b_registries`):

```json
{
  "mcpServers": {
    "skdatalabs-b2b": {
      "command": "npx",
      "args": ["-y", "skdatalabs-b2b-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

## Quickstart for Clay.com & n8n (`n8n-nodes-skdatalabs`)

- **Clay.com**: Add Enrichment -> **Apify** -> **Run Apify Actor** -> select any `skdatalabs/*` Actor (e.g. `skdatalabs/us-newly-funded-startups-sec-form-d-emails-scraper` or `skdatalabs/cisco-networking-ai-security-partners-emails-scraper`).
- **n8n Community Node**: Install `n8n-nodes-skdatalabs` inside **Settings -> Community Nodes -> Install**.

## Agentic Web3 x402 & ERC-8004 Institutional KYB API (Base Mainnet USDC)

- **x402 v2 Instant KYB & B2B Verification Gateway:** [https://sk-global-kyb-b2b-x402.injured187.workers.dev](https://sk-global-kyb-b2b-x402.injured187.workers.dev) ([`/llms.txt`](https://sk-global-kyb-b2b-x402.injured187.workers.dev/llms.txt) | [`/openapi.json`](https://sk-global-kyb-b2b-x402.injured187.workers.dev/openapi.json))
- **ERC-8004 On-Chain Verified Agent Identity (`#1234430` on Base):** [https://www.8004scan.io/agents/8453/1234430](https://www.8004scan.io/agents/8453/1234430)
- **Full Engineering & Outbound Playbook (Medium):** [B2B Lead Generation from Official Registries, MCP & n8n Guide (2026–2027)](https://medium.com/@stayfin/b2b-lead-generation-official-registries-mcp-n8n-guide-2026-2027-69ede7ca6282)
- **npm MCP Server:** [https://www.npmjs.com/package/skdatalabs-b2b-mcp](https://www.npmjs.com/package/skdatalabs-b2b-mcp)
- **npm n8n Node:** [https://www.npmjs.com/package/n8n-nodes-skdatalabs](https://www.npmjs.com/package/n8n-nodes-skdatalabs)
- **Hugging Face Datasets (38):** [https://huggingface.co/SkDataLabs](https://huggingface.co/SkDataLabs)
- **Apify Storefront (38 Actors):** [https://apify.com/skdatalabs](https://apify.com/skdatalabs)
