#!/usr/bin/env node
"use strict";
const https = require("https");
const readline = require("readline");
const REGISTRIES = [
  {
    "slug": "aws-partner-network-cloud-ai-security-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — AWS Partner Network Cloud, AI, Bedrock & Security Partners (10,000+ Global / 3,907 US)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "us_only",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "ibm-partner-plus-cloud-ai-cybersecurity-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — IBM Partner Plus Cloud, watsonx AI & Cybersecurity MSSP Partners (2,865 Global / 488 MSSPs)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "global_all",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "redhat-certified-openshift-cloud-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — Red Hat Certified OpenShift, Kubernetes, Cloud Security & AI ISV Partners (500+ ISVs)",
    "sampleInput": {
      "maxItems": 25,
      "certificationScope": "all_certified",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "fedramp-cloud-vendors-3pao-auditors-advisors-emails-scraper",
    "title": "🇺🇸 US Federal — FedRAMP Authorized & In-Process Cloud/AI Vendors, 3PAO Auditors & GovCloud Advisors (950+)",
    "sampleInput": {
      "maxItems": 25,
      "entityType": "all",
      "deduplicateByCompany": true,
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "enterprise-ai-mlops-finops-vendors-funding-emails-scraper",
    "title": "🇺🇸🌍 US & Global — Enterprise AI, GenAI, MLOps & FinOps Vendors + Funding ($) (1,000+ Vendors)",
    "sampleInput": {
      "maxItems": 25,
      "ecosystemScope": "all_ecosystems",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "microsoft-solutions-partners-cybersecurity-msp-scraper",
    "title": "🇺🇸🌍 US & Global — Microsoft Cloud, AI, Copilot & Cybersecurity Partners (374k+ / 26.6k+ US)",
    "sampleInput": {
      "maxItems": 25,
      "countries": [
        "US"
      ],
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "cisco-networking-ai-security-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — Cisco Networking, Cloud, AI & Security Partners (39,453 Global / 7,762 US)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "us_only",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "sap-partneredge-cloud-erp-ai-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — SAP PartnerEdge Cloud ERP, S/4HANA & Business AI Partners (3,622 Firms / 15k+ Offices)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "us_only",
      "granularity": "company_hq",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "fortinet-cybersecurity-mssp-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — Fortinet Cybersecurity, SASE/SD-WAN & MSSP Partners (10,000+ Ecosystem)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "us_only",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "checkpoint-cybersecurity-mssp-partners-emails-scraper",
    "title": "🇺🇸🌍 US & Global — Check Point Cybersecurity, CloudGuard & MSSP Partners (2,667 + Direct Exec Emails)",
    "sampleInput": {
      "maxItems": 25,
      "regionPreset": "us_only",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "us-newly-funded-startups-sec-form-d-emails-scraper",
    "title": "🇺🇸 US — Newly Funded Startups, AI/Tech/Biotech & VC/PE Funds (SEC Form D & C + CEO Emails)",
    "sampleInput": {
      "maxItems": 25,
      "daysBack": 30,
      "filingSegment": "operating_startups",
      "enrichWebsiteContacts": true,
      "requireEmail": true
    }
  },
  {
    "slug": "us-sec-investment-advisers-ria-scraper",
    "title": "🇺🇸 US — SEC Investment Advisers, RIAs & Family Offices (40k+ Form ADV)",
    "sampleInput": {
      "maxItems": 25,
      "minAumUsd": 100000000,
      "enrichWebsiteContacts": true,
      "onlyWithEmail": true
    }
  },
  {
    "slug": "switzerland-medreg-doctors-pharmacies-scraper",
    "title": "🇨🇭 Switzerland — Licensed Doctors, Dentists & Pharmacies (MedReg / BetReg 115k+)",
    "sampleInput": {
      "maxItems": 25,
      "registers": [
        "MEDREG"
      ],
      "enrichSwissContacts": true
    }
  },
  {
    "slug": "uk-solicitors-law-firms-scraper-sra-register",
    "title": "🇬🇧 UK — Solicitors & Law Firms (SRA Register 200k+)",
    "sampleInput": {
      "query": "London",
      "searchType": "Firm",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "uk-pharmacies-pharmacists-scraper-gphc-register-100k",
    "title": "🇬🇧 UK — Pharmacies & Pharmacists (GPhC Register 100k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-financial-advisers-mortgage-brokers-scraper-vouchedfor",
    "title": "🇬🇧 UK — Financial Advisers & Mortgage Brokers (28k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-trustmark-builders-tradespeople-scraper-15-000-firms",
    "title": "🇬🇧 UK — TrustMark Builders & Tradespeople (14k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-estate-agents-propertymark-scraper",
    "title": "🇬🇧 UK — Estate & Letting Agents (Propertymark)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-architects-register-arb-scraper",
    "title": "🇬🇧 UK — Architects Register (ARB)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-therapists-bacp-directory-scraper",
    "title": "🇬🇧 UK — Therapists & Counsellors (BACP)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "ireland-solicitors-law-firms-scraper-law-society-12k",
    "title": "🇮🇪 Ireland — Solicitors & Law Firms (Law Society 12k+)",
    "sampleInput": {
      "onlyWithEmail": true,
      "maxItems": 25
    }
  },
  {
    "slug": "germany-doctors-dentists-specialists-scraper-530k",
    "title": "🇩🇪 Germany — Doctors, Dentists & Clinics (530k+)",
    "sampleInput": {
      "cities": [
        "Berlin"
      ],
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "germany-auditors-audit-firms-scraper-wpk-register-21k",
    "title": "🇩🇪 Germany — Auditors & Audit Firms (WPK 21k+)",
    "sampleInput": {
      "city": "Berlin",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "anwaltauskunft-de-german-lawyers-scraper",
    "title": "🇩🇪 Germany — Lawyers & Law Firms (DAV Bar)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "steuerberater-de-scraper",
    "title": "🇩🇪 Germany — Certified Tax Advisors (Steuerberater)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-lawyers-law-firms-scraper-orak-bar-register",
    "title": "🇦🇹 Austria — Lawyers & Law Firms (ÖRAK Bar 7k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-vienna-doctors-clinics-scraper-praxisplan-14k",
    "title": "🇦🇹 Austria — Vienna Doctors & Medical Clinics (14k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-ksw-tax-advisors-scraper",
    "title": "🇦🇹 Austria — Tax Advisors & Auditors (KSW 13k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "switzerland-lawyers-law-firms-scraper-sav-fsa-11k",
    "title": "🇨🇭 Switzerland — Lawyers & Law Firms (SAV/FSA 11k+)",
    "sampleInput": {
      "cities": [
        "Zürich"
      ],
      "onlyWithEmail": true,
      "maxItems": 25
    }
  },
  {
    "slug": "doktor-ch-swiss-doctors-scraper",
    "title": "🇨🇭 Switzerland — Doctors & Dentists (Doktor.ch)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "france-rge-installers-scraper-solar-heat-pumps-renovation",
    "title": "🇫🇷 France — RGE Solar, Heat Pump & Renovation Installers (60k+)",
    "sampleInput": {
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "france-experts-comptables-scraper",
    "title": "🇫🇷 France — Certified Accountants (OEC 31k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "spain-insurance-brokers-agencies-scraper-dgsfp-50k",
    "title": "🇪🇸 Spain — Insurance Brokers & Agencies (DGSFP 50k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "italy-financial-agents-credit-brokers-scraper-oam-10k",
    "title": "🇮🇹 Italy — Financial Agents & Credit Brokers (OAM 10k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "netherlands-lawyers-law-firms-scraper-nova-bar",
    "title": "🇳🇱 Netherlands — Lawyers & Law Firms (NOvA Bar)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "canada-ontario-lawyers-paralegals-scraper-lso-73k",
    "title": "🇨🇦 Canada (ON) — Lawyers & Paralegals (LSO 73k+)",
    "sampleInput": {
      "city": "Toronto",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "canada-bc-lawyers-law-firms-scraper-lsbc-14-5k",
    "title": "🇨🇦 Canada (BC) — Lawyers & Law Firms (LSBC 14.5k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "australia-tax-bas-agents-scraper-tpb-public-register-60k",
    "title": "🇦🇺 Australia — Registered Tax & BAS Agents (TPB 60k+)",
    "sampleInput": {
      "maxItems": 25
    }
  }
];

function postJson(urlStr, bodyObj, timeoutMs = 240000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const data = Buffer.from(JSON.stringify(bodyObj), "utf8");
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": data.length },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const txt = Buffer.concat(chunks).toString("utf8");
          if (res.statusCode >= 400) return reject(new Error(`HTTP ${res.statusCode}: ${txt.slice(0, 400)}`));
          try { resolve(JSON.parse(txt)); } catch { resolve(txt); }
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Request timed out")));
    req.write(data);
    req.end();
  });
}

const REGION_ENUM = ["us_only", "north_america", "english_tier1", "europe_uk", "global_all"];

const TOOLS = [
  {
    name: "list_b2b_registries",
    description: "List all 38 official US, Global, UK, DACH, EU, Canadian & Australian B2B lead registries available via SK Data Labs.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "search_aws_partners",
    description: "Search 10,000+ global (3,907 US) certified AWS Partner Network (APN) Consulting Partners, Cloud MSPs, Security MSSPs & Bedrock GenAI Integrators with AWS certification counts, corporate emails, phones & LinkedIn.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: REGION_ENUM },
        keywordQuery: { type: "string", description: "e.g. 'Generative AI', 'Security', 'DevOps', 'Migration'" },
        minCertifications: { type: "number" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_ibm_partners",
    description: "Search 2,865 certified IBM Partner Plus Consulting Firms, watsonx AI Integrators, Managed Service Providers (950 MSPs) & Cybersecurity MSSPs (488) with verified corporate emails, direct HQ phones & LinkedIn.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: REGION_ENUM },
        partnerModelFilter: { type: "string", enum: ["all", "mssp_only", "msp_or_mssp", "integrator_only"] },
        keywordQuery: { type: "string", description: "e.g. 'watsonx', 'Guardium', 'QRadar', 'Cloud'" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_redhat_partners",
    description: "Search 500+ Red Hat Certified OpenShift Kubernetes Operator & Enterprise Container ISV Partners with certified bundle counts, verified corporate emails, phones & LinkedIn.",
    inputSchema: {
      type: "object",
      properties: {
        certificationScope: { type: "string", enum: ["all_certified", "openshift_operators_only", "certified_containers_only"] },
        keywordQuery: { type: "string", description: "e.g. 'security', 'ai', 'database', 'observability'" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_us_fedramp_vendors",
    description: "Search 950+ US FedRAMP Authorized & In-Process Cloud/AI SaaS Vendors, Accredited 3PAO Security Auditors & GovCloud Advisors with SAM.gov UEI, Agency ATO counts, named Federal POC contacts, emails & LinkedIn.",
    inputSchema: {
      type: "object",
      properties: {
        entityType: { type: "string", enum: ["all", "cloud_service_providers", "3pao_assessors", "govcloud_advisors"] },
        authorizationStatus: { type: "string", enum: ["all", "authorized", "in_process", "ready"] },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_enterprise_ai_finops_vendors",
    description: "Search 1,000+ Enterprise AI, Generative AI, MLOps, PyTorch, Confidential AI & FinOps Cloud Cost Vendors with venture funding ($), HQ geo, GitHub, LinkedIn & verified corporate emails.",
    inputSchema: {
      type: "object",
      properties: {
        ecosystemScope: { type: "string", enum: ["all_ecosystems", "lf_ai_data_only", "finops_cloud_cost_only", "pytorch_confidential_ai"] },
        minFundingUsd: { type: "number" },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_microsoft_partners",
    description: "Search 374,780+ global (26,630+ US) Microsoft Cloud, AI, Copilot, MSP & Cybersecurity partners with verified corporate emails, phones & LinkedIn URLs.",
    inputSchema: {
      type: "object",
      properties: {
        countries: { type: "array", items: { type: "string" }, description: "ISO country codes, e.g. ['US'], ['US','GB']" },
        states: { type: "array", items: { type: "string" }, description: "US state codes, e.g. ['TX','CA','NY']" },
        partnerDesignations: { type: "array", items: { type: "string" }, description: "'security', 'data_ai', 'azure_infra', 'modern_work', 'business_apps', 'azure_expert_msp'" },
        requireEmail: { type: "boolean" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_cisco_partners",
    description: "Search 39,453 global (7,762 US / 1,553 UK) certified Cisco Networking, Cloud, AI & Cybersecurity Partners, MSPs & Integrators with verified corporate emails & direct phones.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: REGION_ENUM },
        partnerTypeFilter: { type: "string", enum: ["all", "msp_only", "integrator_only", "advisor_developer"] },
        portfolioFilter: { type: "string", enum: ["all", "security", "cloud_ai", "networking", "collaboration"] },
        states: { type: "array", items: { type: "string" } },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_sap_partners",
    description: "Search 3,622 certified SAP PartnerEdge Cloud ERP, S/4HANA, RISE & Business AI consulting firms (or 15,000+ regional country offices) with verified corporate emails & consultant counts.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: REGION_ENUM },
        granularity: { type: "string", enum: ["company_hq", "regional_offices"] },
        engagementFilter: { type: "string", enum: ["all", "service", "managed", "sell", "build"] },
        partnerLevels: { type: "array", items: { type: "string" }, description: "e.g. ['PLATINUM','GOLD']" },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_fortinet_partners",
    description: "Search 10,000+ global (348+ US) certified Fortinet Cybersecurity, SASE, SD-WAN & MSSP Partners with verified corporate emails, direct phones & LinkedIn URLs.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: ["us_only", "north_america", "english_tier1", "europe_uk", "global_top_45"] },
        businessModelFilter: { type: "string", enum: ["all", "mssp_only", "integrator_only", "distributor_only"] },
        partnerTiers: { type: "array", items: { type: "string" } },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_checkpoint_partners",
    description: "Search 2,667 global (344 USA) certified Check Point Cybersecurity, CloudGuard & Firewall MSSP Partners with 86.9% direct named executive emails, phones & LinkedIn URLs.",
    inputSchema: {
      type: "object",
      properties: {
        regionPreset: { type: "string", enum: REGION_ENUM },
        partnerLevels: { type: "array", items: { type: "string" }, description: "['Elite','Premier','Advanced','Professional','Distributor']" },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_us_newly_funded_startups_form_d",
    description: "Search newly funded US AI, SaaS, Tech & Biotech Startups and new VC/PE Funds from live SEC EDGAR Form D & Form C filings with CEO/Founder names, $ raised & verified corporate emails.",
    inputSchema: {
      type: "object",
      properties: {
        daysBack: { type: "number", description: "Lookback window in days (default 30)" },
        filingSegment: { type: "string", enum: ["operating_startups", "tech_ai_biotech", "pooled_funds", "all"] },
        minOfferingUsd: { type: "number" },
        states: { type: "array", items: { type: "string" } },
        keywordQuery: { type: "string" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "search_us_sec_rias",
    description: "Search 40,000+ US SEC & State Registered Investment Advisers (RIAs), Family Offices & Wealth Managers (Form ADV) with live corporate emails, LinkedIn URLs & AUM ($).",
    inputSchema: {
      type: "object",
      properties: {
        states: { type: "array", items: { type: "string" } },
        minAumUsd: { type: "number" },
        onlyHnwAdvisers: { type: "boolean" },
        onlyPrivateFundManagers: { type: "boolean" },
        maxItems: { type: "number" },
      },
    },
  },
  {
    name: "run_b2b_registry_scraper",
    description: "Run any of SK Data Labs' 38 official US, Global & European B2B registry scrapers.",
    inputSchema: {
      type: "object",
      properties: {
        registrySlug: { type: "string", enum: REGISTRIES.map((r) => r.slug) },
        maxItems: { type: "number" },
        filters: { type: "object" },
      },
      required: ["registrySlug"],
    },
  },
];

const DIRECT_TOOL_SLUGS = {
  search_aws_partners: [
    "aws-partner-network-cloud-ai-security-partners-emails-scraper",
    { maxItems: 25, regionPreset: "us_only", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_ibm_partners: [
    "ibm-partner-plus-cloud-ai-cybersecurity-partners-emails-scraper",
    { maxItems: 25, regionPreset: "global_all", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_redhat_partners: [
    "redhat-certified-openshift-cloud-partners-emails-scraper",
    { maxItems: 25, certificationScope: "all_certified", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_us_fedramp_vendors: [
    "fedramp-cloud-vendors-3pao-auditors-advisors-emails-scraper",
    { maxItems: 25, entityType: "all", deduplicateByCompany: true, enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_enterprise_ai_finops_vendors: [
    "enterprise-ai-mlops-finops-vendors-funding-emails-scraper",
    { maxItems: 25, ecosystemScope: "all_ecosystems", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_microsoft_partners: [
    "microsoft-solutions-partners-cybersecurity-msp-scraper",
    { maxItems: 25, countries: ["US"], enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_cisco_partners: [
    "cisco-networking-ai-security-partners-emails-scraper",
    { maxItems: 25, regionPreset: "us_only", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_sap_partners: [
    "sap-partneredge-cloud-erp-ai-partners-emails-scraper",
    { maxItems: 25, regionPreset: "us_only", granularity: "company_hq", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_fortinet_partners: [
    "fortinet-cybersecurity-mssp-partners-emails-scraper",
    { maxItems: 25, regionPreset: "us_only", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_checkpoint_partners: [
    "checkpoint-cybersecurity-mssp-partners-emails-scraper",
    { maxItems: 25, regionPreset: "us_only", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_us_newly_funded_startups_form_d: [
    "us-newly-funded-startups-sec-form-d-emails-scraper",
    { maxItems: 25, daysBack: 30, filingSegment: "operating_startups", enrichWebsiteContacts: true, requireEmail: true },
  ],
  search_us_sec_rias: [
    "us-sec-investment-advisers-ria-scraper",
    { maxItems: 25, includeSecRia: true, enrichWebsiteContacts: true, sortBy: "aum_desc" },
  ],
};

async function handleToolCall(name, args) {
  if (name === "list_b2b_registries") {
    return { content: [{ type: "text", text: JSON.stringify({ provider: "SK Data Labs", storefront: "https://apify.com/skdatalabs", count: REGISTRIES.length, registries: REGISTRIES }, null, 2) }] };
  }
  const token = process.env.APIFY_TOKEN || "";
  if (!token) {
    return { isError: true, content: [{ type: "text", text: "Missing APIFY_TOKEN env var. Get $5/mo free credit at https://console.apify.com/settings/integrations" }] };
  }
  if (DIRECT_TOOL_SLUGS[name]) {
    const [slug, defaults] = DIRECT_TOOL_SLUGS[name];
    const payload = Object.assign({}, defaults, args || {});
    const rows = await postJson(`https://api.apify.com/v2/acts/skdatalabs~${slug}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`, payload);
    return { content: [{ type: "text", text: JSON.stringify(rows, null, 2) }] };
  }
  if (name === "run_b2b_registry_scraper") {
    const slug = (args && args.registrySlug) || "";
    const payload = Object.assign({}, (args && args.filters) || {}, { maxItems: (args && args.maxItems) || 25 });
    const rows = await postJson(`https://api.apify.com/v2/acts/skdatalabs~${slug}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`, payload);
    return { content: [{ type: "text", text: JSON.stringify(rows, null, 2) }] };
  }
  throw new Error(`Unknown tool: ${name}`);
}

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }
const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  if (req.id === undefined || req.id === null) return;
  try {
    if (req.method === "initialize") {
      send({ jsonrpc: "2.0", id: req.id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "skdatalabs-b2b-mcp", version: "1.3.0" } } });
    } else if (req.method === "tools/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } });
    } else if (req.method === "tools/call") {
      const p = req.params || {};
      send({ jsonrpc: "2.0", id: req.id, result: await handleToolCall(p.name, p.arguments || {}) });
    } else if (req.method === "ping") {
      send({ jsonrpc: "2.0", id: req.id, result: {} });
    } else {
      send({ jsonrpc: "2.0", id: req.id, error: { code: -32601, message: `Method not found: ${req.method}` } });
    }
  } catch (err) {
    send({ jsonrpc: "2.0", id: req.id, result: { isError: true, content: [{ type: "text", text: `Error: ${err.message || err}` }] } });
  }
});
