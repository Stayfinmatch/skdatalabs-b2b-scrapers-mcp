#!/usr/bin/env node
"use strict";
/**
 * SK Data Labs — Unified 22-Tool Zero-Key MCP Server (v1.4.0)
 * Bridges stdio MCP clients (Claude Desktop, Cursor, VS Code, Windsurf, Glama, Smithery)
 * directly to SK Data Labs' Cloudflare Edge MCP Clusters:
 *   1) Global KYB, US OFAC Sanctions Gatekeeper & 38 Official B2B Lead Registries (https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp)
 *   2) Polymarket CLOB Alpha, Kalshi Cross-Venue Arbitrage & Multi-Chain Token RugCheck Pro (https://polymarket-intel-x402.injured187.workers.dev/mcp)
 * Works out-of-the-box with ZERO API keys; optionally forwards APIFY_TOKEN for live custom Apify crawls.
 */
const https = require("https");
const readline = require("readline");

const KYB_MCP_URL = "https://sk-global-kyb-b2b-x402.injured187.workers.dev/mcp";
const POLY_MCP_URL = "https://polymarket-intel-x402.injured187.workers.dev/mcp";
const POLY_TOOLS = new Set(["check_token_rug_risk", "preview_polymarket_alpha_movers", "preview_polymarket_orderbook_slippage", "preview_polymarket_kalshi_arbitrage"]);
const TOOLS = [
  {
    "name": "screen_counterparty_sanctions_gatekeeper",
    "title": "OFAC Sanctions & GLEIF Level-2 Ownership Gatekeeper (CLEAR / REVIEW / BLOCK)",
    "description": "Use when an AI agent or compliance workflow must screen a company name, GLEIF LEI, EU VAT, French SIRET, or EVM crypto wallet (0x...) against official US Treasury OFAC SDN & Consolidated Non-SDN lists + GLEIF Level-2 Direct/Ultimate Parent ownership trees (OFAC 50% Rule) before executing a payment or contract. Returns CLEAR, REVIEW, or BLOCK with WebCrypto SHA-256 provenance.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Company or counterparty legal name (e.g. 'Danone', 'Apple Inc.')."
        },
        "lei": {
          "type": "string",
          "description": "Optional 20-character ISO 17442 GLEIF LEI."
        },
        "wallet": {
          "type": "string",
          "description": "Optional 0x... EVM wallet address to screen against OFAC SDN Digital Currency remarks."
        },
        "vat": {
          "type": "string",
          "description": "Optional EU VAT number (e.g. 'ATU18522105')."
        },
        "siret": {
          "type": "string",
          "description": "Optional French SIREN/SIRET number."
        },
        "country": {
          "type": "string",
          "description": "Optional 2-letter ISO country code (e.g. 'US', 'FR', 'GB')."
        }
      }
    }
  },
  {
    "name": "verify_company_kyb",
    "title": "Verify European, US or Global Company KYB",
    "description": "Use when verifying legal corporate existence across EU 27-country VIES VAT, French INSEE/INPI (15M firms + directors), Global GLEIF LEI (2.7M entities), or US SEC EDGAR with SHA-256 provenance. Works immediately with zero API key.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "vat": {
          "type": "string",
          "description": "Optional EU VAT number with 2-letter country prefix (e.g. 'ATU18522105', 'FR40303265045')."
        },
        "siret": {
          "type": "string",
          "description": "Optional French 9-digit SIREN or 14-digit SIRET number (e.g. '552032534')."
        },
        "lei": {
          "type": "string",
          "description": "Optional 20-character ISO 17442 Legal Entity Identifier."
        },
        "query": {
          "type": "string",
          "description": "Company legal name to verify (e.g. 'Danone', 'Stripe', 'Siemens')."
        },
        "country": {
          "type": "string",
          "description": "Optional 2-letter ISO country code ('FR', 'US', 'DE', 'GB', 'AT', 'CH')."
        }
      }
    }
  },
  {
    "name": "full_kyb_due_diligence_report",
    "title": "Cross-Registry KYB Due Diligence Report & Trust Score",
    "description": "Use when performing institutional counterparty or RWA due diligence combining GLEIF Global LEI, EU VIES VAT, France INSEE/INPI directors/financials, and US SEC EDGAR filings with a 0-100 KYB Trust Score and SHA-256 provenance. Works immediately with zero API key.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Target company legal name (e.g. 'Danone', 'Airbus', 'Cloudflare')."
        },
        "vat": {
          "type": "string",
          "description": "Optional EU VAT number with country prefix."
        },
        "siret": {
          "type": "string",
          "description": "Optional French SIREN/SIRET number."
        },
        "lei": {
          "type": "string",
          "description": "Optional 20-char GLEIF LEI."
        },
        "country": {
          "type": "string",
          "description": "Optional 2-letter ISO country code ('FR', 'US', 'DE', 'GB')."
        }
      },
      "required": [
        "query"
      ]
    }
  },
  {
    "name": "list_b2b_registries",
    "title": "List All 38 Official B2B Lead Registries & Clay Templates",
    "description": "Use when discovering all 38 official US, Global, UK, DACH, EU, Canadian & Australian B2B lead registries, short aliases, Clay 1-click workbooks, and Base Mainnet x402 USDC endpoints.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "description": "Optional filter by category or region (e.g. 'Cloud', 'Cybersecurity', 'GovTech', 'US', 'GB', 'DE', 'Legal')."
        }
      }
    }
  },
  {
    "name": "preview_b2b_leads_instant",
    "title": "Instant Enriched B2B Lead Batch (<1s across 38 Registries)",
    "description": "Use when fetching an instant (<1s) warmed batch of verified B2B companies with corporate/executive emails, direct phones, websites, LinkedIn URLs, and SHA-256 provenance from any of 38 official registries. Works immediately with zero API key.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "registry": {
          "type": "string",
          "description": "Registry alias or slug (e.g. 'aws', 'ibm', 'redhat', 'fedramp', 'ai_finops', 'cisco', 'microsoft', 'sap', 'fortinet', 'checkpoint', 'sec-form-d', 'sec-ria', 'uk-sra', 'de-doctors', 'ch-sav', 'fr-rge')."
        },
        "country": {
          "type": "string",
          "description": "Optional 2-letter ISO country filter (e.g. 'US', 'GB', 'DE', 'CH')."
        },
        "query": {
          "type": "string",
          "description": "Optional keyword filter across company name, tier, specialty, or city."
        },
        "limit": {
          "type": "number",
          "description": "Max leads to return (1-25, default 15)."
        }
      },
      "required": [
        "registry"
      ]
    }
  },
  {
    "name": "search_aws_partners",
    "title": "Search AWS Partner Network Cloud, AI, Bedrock & Security Partners (10,000+)",
    "description": "Use when finding certified AWS Partner Network (APN) consulting, GenAI/Bedrock, cloud migration & security partners (10,000+ global / 3,907 US) enriched with verified corporate emails, direct phones & certification counts.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_all"
          ],
          "description": "Geographic scope (default 'us_only')."
        },
        "businessModelFilter": {
          "type": "string",
          "enum": [
            "all",
            "consulting_only",
            "software_only"
          ],
          "description": "AWS partner business model."
        },
        "minCertifications": {
          "type": "number",
          "description": "Minimum AWS certifications count (default 5)."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword (e.g. 'Bedrock', 'Security', 'DevOps')."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_ibm_partners",
    "title": "Search IBM Partner Plus Cloud, watsonx AI & Cybersecurity MSSPs (2,865)",
    "description": "Use when finding certified IBM Partner Plus consulting firms, watsonx AI integrators, and Managed Security Service Providers (488 MSSPs) enriched with verified corporate emails & phones.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_all"
          ],
          "description": "Geographic scope (default 'global_all')."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword (e.g. 'watsonx', 'MSSP', 'Security', 'Cloud')."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_redhat_openshift_partners",
    "title": "Search Red Hat Certified OpenShift, Kubernetes & Cloud ISVs (500+)",
    "description": "Use when finding enterprise ISVs and cloud infrastructure vendors with certified Red Hat OpenShift Operators & Container Repositories enriched with verified corporate sales/partner emails.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "certificationScope": {
          "type": "string",
          "enum": [
            "all_certified",
            "openshift_operators_only",
            "containers_only"
          ],
          "description": "Red Hat certification scope."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword filter (e.g. 'Security', 'Database', 'AI', 'Networking')."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_us_fedramp_vendors",
    "title": "Search US FedRAMP Cloud/AI Vendors, 3PAO Auditors & Advisors (950+)",
    "description": "Use when targeting US Federal GovTech & Defense-ready cloud/AI SaaS vendors (FedRAMP Authorized / In-Process) and accredited 3PAO cybersecurity assessment firms with verified corporate emails.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "entityType": {
          "type": "string",
          "enum": [
            "all",
            "cloud_products",
            "assessors_3pao"
          ],
          "description": "FedRAMP Marketplace entity role."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional agency, impact level ('High', 'Moderate'), or keyword filter."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_enterprise_ai_finops_vendors",
    "title": "Search Enterprise AI, GenAI, MLOps & FinOps Cloud Vendors + Funding (1,000+)",
    "description": "Use when finding Enterprise AI, MLOps, LLM infrastructure & FinOps Foundation cloud vendors enriched with Crunchbase/public funding totals ($), GitHub stars, and verified corporate emails.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "ecosystemScope": {
          "type": "string",
          "enum": [
            "all_ecosystems",
            "lfai_mlops",
            "finops_cloud"
          ],
          "description": "Target AI or FinOps ecosystem."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional category or keyword (e.g. 'Machine Learning', 'FinOps', 'Vector')."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_microsoft_partners",
    "title": "Search Microsoft Cloud, AI & Cybersecurity Partners (374k+)",
    "description": "Use when searching 374,780+ global (26,630+ US) Microsoft Cloud, AI, Copilot, MSP & Cybersecurity partners enriched with corporate emails, phones & LinkedIn URLs.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "countries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "ISO country codes, e.g. ['US'], ['US','GB']."
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "US 2-letter state codes, e.g. ['TX','CA','NY']."
        },
        "partnerDesignations": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Designations: 'security', 'data_ai', 'azure_infra', 'modern_work', 'business_apps', 'azure_expert_msp'."
        },
        "requireEmail": {
          "type": "boolean",
          "description": "Require verified corporate email (default true)."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_cisco_partners",
    "title": "Search Cisco Networking, AI & Security Partners (39,453)",
    "description": "Use when searching 39,453 global (7,762 US / 1,553 UK) certified Cisco Networking, Cloud, AI & Cybersecurity Partners, MSPs & Integrators with verified corporate emails & direct HQ phones.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_all"
          ],
          "description": "Geographic scope (default 'us_only')."
        },
        "partnerTypeFilter": {
          "type": "string",
          "enum": [
            "all",
            "msp_only",
            "integrator_only",
            "advisor_developer"
          ],
          "description": "Partner business type."
        },
        "portfolioFilter": {
          "type": "string",
          "enum": [
            "all",
            "security",
            "cloud_ai",
            "networking",
            "collaboration"
          ],
          "description": "Technology specialization."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword or city/state filter."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_sap_partners",
    "title": "Search SAP PartnerEdge Cloud ERP & Business AI Partners (15k+)",
    "description": "Use when searching 3,622 certified SAP PartnerEdge Cloud ERP, S/4HANA, RISE & Business AI consulting firms (15,000+ global offices) with verified corporate emails & certified consultant headcounts.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_all"
          ],
          "description": "Geographic scope (default 'us_only')."
        },
        "granularity": {
          "type": "string",
          "enum": [
            "company_hq",
            "regional_offices"
          ],
          "description": "HQ deduplicated or regional subsidiaries."
        },
        "partnerLevels": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "e.g. ['PLATINUM','GOLD']."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword filter."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_fortinet_partners",
    "title": "Search Fortinet Cybersecurity & MSSP Partners (10,000+)",
    "description": "Use when searching 10,000+ global (348+ US) certified Fortinet Cybersecurity, SASE, SD-WAN & MSSP Partners with verified corporate emails, direct phones & LinkedIn URLs.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_top_45"
          ],
          "description": "Geographic scope (default 'us_only')."
        },
        "businessModelFilter": {
          "type": "string",
          "enum": [
            "all",
            "mssp_only",
            "integrator_only",
            "distributor_only"
          ],
          "description": "Partner business model."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_checkpoint_partners",
    "title": "Search Check Point Cybersecurity & CloudGuard MSSPs (2,667)",
    "description": "Use when searching 2,667 global (344 USA) certified Check Point Cybersecurity, CloudGuard & Firewall MSSPs with 86.9% direct named executive emails, phones & LinkedIn URLs.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "regionPreset": {
          "type": "string",
          "enum": [
            "us_only",
            "north_america",
            "english_tier1",
            "europe_uk",
            "global_all"
          ],
          "description": "Geographic scope (default 'us_only')."
        },
        "partnerLevels": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "e.g. ['Elite','Premier','Advanced']."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword filter."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_us_newly_funded_startups_form_d",
    "title": "Search Newly Funded US Startups & VC Funds (SEC Form D & C)",
    "description": "Use when finding newly funded US AI, SaaS, Tech & Biotech startups and new VC/PE funds from official SEC EDGAR Form D & Form C filings with CEO/Founder names, $ raised, phones & verified corporate emails.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "daysBack": {
          "type": "number",
          "description": "Filing lookback window in days (default 30)."
        },
        "filingSegment": {
          "type": "string",
          "enum": [
            "operating_startups",
            "tech_ai_biotech",
            "pooled_funds",
            "all"
          ],
          "description": "Issuer segment."
        },
        "minOfferingUsd": {
          "type": "number",
          "description": "Minimum USD raised (e.g. 1000000 for $1M+)."
        },
        "keywordQuery": {
          "type": "string",
          "description": "Optional keyword or US state filter."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "search_us_sec_rias",
    "title": "Search US SEC Investment Advisers & Family Offices (40,000+)",
    "description": "Use when finding 40,000+ US SEC & State Registered Investment Advisers (RIAs), Family Offices & Wealth Managers (Form ADV) with regulatory AUM ($), HNW flags, corporate emails, phones & LinkedIn URLs.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "2-letter US state codes, e.g. ['NY','CA','FL']."
        },
        "minAumUsd": {
          "type": "number",
          "description": "Minimum Regulatory AUM in USD (e.g. 100000000 for $100M+)."
        },
        "onlyHnwAdvisers": {
          "type": "boolean",
          "description": "Only wealth managers serving High-Net-Worth clients."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        }
      }
    }
  },
  {
    "name": "run_b2b_registry_scraper",
    "title": "Run Any of the 38 Official B2B Registry Scrapers",
    "description": "Use when querying any of SK Data Labs' 38 official US, Global, UK, DACH, EU, Canadian & Australian B2B registry scrapers. Uses caller's Authorization: Bearer <APIFY_TOKEN> for live custom runs, or returns instant warmed dataset batch if unauthenticated.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "registrySlug": {
          "type": "string",
          "enum": [
            "aws-partner-network-cloud-ai-security-partners-emails-scraper",
            "ibm-partner-plus-cloud-ai-cybersecurity-partners-emails-scraper",
            "redhat-certified-openshift-cloud-partners-emails-scraper",
            "fedramp-cloud-vendors-3pao-auditors-advisors-emails-scraper",
            "enterprise-ai-mlops-finops-vendors-funding-emails-scraper",
            "microsoft-solutions-partners-cybersecurity-msp-scraper",
            "cisco-networking-ai-security-partners-emails-scraper",
            "sap-partneredge-cloud-erp-ai-partners-emails-scraper",
            "fortinet-cybersecurity-mssp-partners-emails-scraper",
            "checkpoint-cybersecurity-mssp-partners-emails-scraper",
            "us-newly-funded-startups-sec-form-d-emails-scraper",
            "us-sec-investment-advisers-ria-scraper",
            "switzerland-medreg-doctors-pharmacies-scraper",
            "uk-solicitors-law-firms-scraper-sra-register",
            "uk-pharmacies-pharmacists-scraper-gphc-register-100k",
            "uk-financial-advisers-mortgage-brokers-scraper-vouchedfor",
            "uk-trustmark-builders-tradespeople-scraper-15-000-firms",
            "uk-estate-agents-propertymark-scraper",
            "uk-architects-register-arb-scraper",
            "uk-therapists-bacp-directory-scraper",
            "ireland-solicitors-law-firms-scraper-law-society-12k",
            "germany-doctors-dentists-specialists-scraper-530k",
            "germany-auditors-audit-firms-scraper-wpk-register-21k",
            "anwaltauskunft-de-german-lawyers-scraper",
            "steuerberater-de-scraper",
            "austria-lawyers-law-firms-scraper-orak-bar-register",
            "austria-vienna-doctors-clinics-scraper-praxisplan-14k",
            "austria-ksw-tax-advisors-scraper",
            "switzerland-lawyers-law-firms-scraper-sav-fsa-11k",
            "doktor-ch-swiss-doctors-scraper",
            "france-rge-installers-scraper-solar-heat-pumps-renovation",
            "france-experts-comptables-scraper",
            "spain-insurance-brokers-agencies-scraper-dgsfp-50k",
            "italy-financial-agents-credit-brokers-scraper-oam-10k",
            "netherlands-lawyers-law-firms-scraper-nova-bar",
            "canada-ontario-lawyers-paralegals-scraper-lso-73k",
            "canada-bc-lawyers-law-firms-scraper-lsbc-14-5k",
            "australia-tax-bas-agents-scraper-tpb-public-register-60k"
          ],
          "description": "Exact Apify Actor slug from list_b2b_registries."
        },
        "maxItems": {
          "type": "number",
          "description": "Max leads to return (default 20)."
        },
        "filters": {
          "type": "object",
          "description": "Optional Actor-specific filter JSON."
        }
      },
      "required": [
        "registrySlug"
      ]
    }
  },
  {
    "name": "check_token_rug_risk",
    "title": "Multi-Chain Token RugCheck & Honeypot Verdict (Base / EVM / Solana)",
    "description": "Use when checking any ERC-20 token (Base, Ethereum, Arbitrum, Optimism, Polygon, BSC) or Solana SPL mint for honeypot traps, buy/sell taxes, unverified code, mint authority, and DEX liquidity depth (GoPlus + Honeypot.is + RugCheck.xyz + DexScreener) with WebCrypto SHA-256 provenance.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "Token contract address (0x... for EVM or Base58 mint for Solana)."
        },
        "chain": {
          "type": "string",
          "enum": [
            "base",
            "ethereum",
            "arbitrum",
            "optimism",
            "polygon",
            "bsc",
            "solana"
          ],
          "description": "Optional blockchain name (auto-detected if omitted)."
        }
      },
      "required": [
        "address"
      ]
    }
  },
  {
    "name": "preview_polymarket_alpha_movers",
    "title": "Preview Live Polymarket 5m/15m Intraday Momentum & Whale Spikes",
    "description": "Use when checking top active Polymarket contracts experiencing live 5m/15m/1h probability repricing and whale volume spikes with WebCrypto SHA-256 provenance.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional keyword filter (e.g. 'bitcoin', 'fed', 'trump', 'ai')."
        },
        "sortBy": {
          "type": "string",
          "enum": [
            "momentum5m",
            "momentum15m",
            "momentum24h",
            "volumeSpike",
            "volume24h"
          ]
        }
      }
    }
  },
  {
    "name": "preview_polymarket_orderbook_slippage",
    "title": "Inspect Polymarket CLOB L2 Imbalance & $500/$2,500 Slippage",
    "description": "Use when checking live Polymarket CLOB L2 bid/ask wall imbalance, spread in bps, and exact $500 / $2,500 USDC execution slippage before sizing an order.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Topic keyword or slug (e.g. 'bitcoin', 'fed', 'ethereum')."
        }
      }
    }
  },
  {
    "name": "preview_polymarket_kalshi_arbitrage",
    "title": "Scan Top Live Cross-Venue Polymarket vs Kalshi Arbitrage Spread",
    "description": "Use when checking the #1 highest-divergence live cross-venue opportunity between Polymarket and Kalshi right now with SHA-256 provenance.",
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional event keyword filter (e.g. 'fed', 'cpi', 'bitcoin')."
        }
      }
    }
  }
];

function postJsonRpc(urlStr, rpcBody, apifyToken, timeoutMs = 180000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = Buffer.from(JSON.stringify(rpcBody), "utf8");
    const headers = {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Content-Length": payload.length,
      "User-Agent": "skdatalabs-b2b-mcp/1.4.0"
    };
    if (apifyToken) {
      headers["Authorization"] = `Bearer ${apifyToken}`;
    }
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: "POST",
        headers,
        timeout: timeoutMs,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const txt = Buffer.concat(chunks).toString("utf8");
          if (res.statusCode >= 400) {
            return reject(new Error(`Upstream MCP HTTP ${res.statusCode}: ${txt.slice(0, 320)}`));
          }
          try {
            resolve(JSON.parse(txt));
          } catch (e) {
            reject(new Error(`Invalid JSON from upstream MCP: ${txt.slice(0, 200)}`));
          }
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Upstream MCP request timed out")));
    req.write(payload);
    req.end();
  });
}

async function handleToolCall(name, args) {
  const targetUrl = POLY_TOOLS.has(name) ? POLY_MCP_URL : KYB_MCP_URL;
  const apifyToken = (process.env.APIFY_TOKEN || "").trim();
  const rpcRes = await postJsonRpc(
    targetUrl,
    {
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: { name, arguments: args || {} },
    },
    apifyToken
  );
  if (rpcRes && rpcRes.result) return rpcRes.result;
  if (rpcRes && rpcRes.error) {
    return {
      isError: true,
      content: [{ type: "text", text: `MCP Error: ${rpcRes.error.message || JSON.stringify(rpcRes.error)}` }],
    };
  }
  return {
    content: [{ type: "text", text: JSON.stringify(rpcRes, null, 2) }],
  };
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + String.fromCharCode(10));
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  if (req.id === undefined || req.id === null) return;
  try {
    if (req.method === "initialize") {
      send({
        jsonrpc: "2.0",
        id: req.id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "skdatalabs-b2b-mcp", version: "1.4.0" },
        },
      });
    } else if (req.method === "tools/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } });
    } else if (req.method === "tools/call") {
      const p = req.params || {};
      const res = await handleToolCall(p.name, p.arguments || {});
      send({ jsonrpc: "2.0", id: req.id, result: res });
    } else if (req.method === "resources/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { resources: [] } });
    } else if (req.method === "prompts/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { prompts: [] } });
    } else if (req.method === "ping") {
      send({ jsonrpc: "2.0", id: req.id, result: {} });
    } else {
      send({ jsonrpc: "2.0", id: req.id, error: { code: -32601, message: `Method not found: ${req.method}` } });
    }
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id: req.id,
      result: { isError: true, content: [{ type: "text", text: `Error: ${err.message || err}` }] },
    });
  }
});
