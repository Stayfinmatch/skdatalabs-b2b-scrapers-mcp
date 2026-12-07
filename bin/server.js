#!/usr/bin/env node
"use strict";
const https = require("https");
const readline = require("readline");
const REGISTRIES = [
  {
    "slug": "microsoft-solutions-partners-cybersecurity-msp-scraper",
    "title": "US & Global — Microsoft Cloud, AI, Copilot & Cybersecurity Partners (374k+ / 26.6k+ US)",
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
    "slug": "us-sec-investment-advisers-ria-scraper",
    "title": "US — SEC Investment Advisers, RIAs & Family Offices (40k+)",
    "sampleInput": {
      "maxItems": 25,
      "minAumUsd": 100000000,
      "enrichWebsiteContacts": true,
      "onlyWithEmail": true
    }
  },
  {
    "slug": "switzerland-medreg-doctors-pharmacies-scraper",
    "title": "Switzerland — Licensed Doctors, Dentists & Pharmacies (MedReg / BetReg)",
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
    "title": "UK — Solicitors & Law Firms (SRA Register 200k+)",
    "sampleInput": {
      "query": "London",
      "searchType": "Firm",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "uk-pharmacies-pharmacists-scraper-gphc-register-100k",
    "title": "UK — Pharmacies & Pharmacists (GPhC Register 100k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-financial-advisers-mortgage-brokers-scraper-vouchedfor",
    "title": "UK — Financial Advisers & Mortgage Brokers (28k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-trustmark-builders-tradespeople-scraper-15-000-firms",
    "title": "UK — TrustMark Builders & Tradespeople (14k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-estate-agents-propertymark-scraper",
    "title": "UK — Estate & Letting Agents (Propertymark)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-architects-register-arb-scraper",
    "title": "UK — Architects Register (ARB)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "uk-therapists-bacp-directory-scraper",
    "title": "UK — Therapists & Counsellors (BACP)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "ireland-solicitors-law-firms-scraper-law-society-12k",
    "title": "Ireland — Solicitors & Law Firms (Law Society 12k+)",
    "sampleInput": {
      "onlyWithEmail": true,
      "maxItems": 25
    }
  },
  {
    "slug": "germany-doctors-dentists-specialists-scraper-530k",
    "title": "Germany — Doctors, Dentists & Clinics (530k+)",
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
    "title": "Germany — Auditors & Audit Firms (WPK 21k+)",
    "sampleInput": {
      "city": "Berlin",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "anwaltauskunft-de-german-lawyers-scraper",
    "title": "Germany — Lawyers & Law Firms (DAV Bar)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "steuerberater-de-scraper",
    "title": "Germany — Certified Tax Advisors (Steuerberater)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-lawyers-law-firms-scraper-orak-bar-register",
    "title": "Austria — Lawyers & Law Firms (ÖRAK Bar 7k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-vienna-doctors-clinics-scraper-praxisplan-14k",
    "title": "Austria — Vienna Doctors & Medical Clinics (14k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "austria-ksw-tax-advisors-scraper",
    "title": "Austria — Tax Advisors & Auditors (KSW 13k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "switzerland-lawyers-law-firms-scraper-sav-fsa-11k",
    "title": "Switzerland — Lawyers & Law Firms (SAV/FSA 11k+)",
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
    "title": "Switzerland — Doctors & Dentists (Doktor.ch)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "france-rge-installers-scraper-solar-heat-pumps-renovation",
    "title": "France — RGE Solar, Heat Pump & Renovation Installers (60k+)",
    "sampleInput": {
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "france-experts-comptables-scraper",
    "title": "France — Certified Accountants (OEC 31k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "spain-insurance-brokers-agencies-scraper-dgsfp-50k",
    "title": "Spain — Insurance Brokers & Agencies (DGSFP 50k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "italy-financial-agents-credit-brokers-scraper-oam-10k",
    "title": "Italy — Financial Agents & Credit Brokers (OAM 10k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "netherlands-lawyers-law-firms-scraper-nova-bar",
    "title": "Netherlands — Lawyers & Law Firms (NOvA Bar)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "canada-ontario-lawyers-paralegals-scraper-lso-73k",
    "title": "Canada (ON) — Lawyers & Paralegals (LSO 73k+)",
    "sampleInput": {
      "city": "Toronto",
      "emailOnly": true,
      "maxItems": 25
    }
  },
  {
    "slug": "canada-bc-lawyers-law-firms-scraper-lsbc-14-5k",
    "title": "Canada (BC) — Lawyers & Law Firms (LSBC 14.5k+)",
    "sampleInput": {
      "maxItems": 25
    }
  },
  {
    "slug": "australia-tax-bas-agents-scraper-tpb-public-register-60k",
    "title": "Australia — Registered Tax & BAS Agents (TPB 60k+)",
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

const TOOLS = [
  {
    name: "list_b2b_registries",
    description: "List all 28 official US, Global, UK, DACH, EU, Canadian & Australian B2B lead registries available via SK Data Labs.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "search_microsoft_partners",
    description: "Search 374,780+ global (26,630+ US) Microsoft Cloud, AI, Copilot, MSP & Cybersecurity partner companies enriched with verified corporate emails, phones & LinkedIn URLs.",
    inputSchema: {
      type: "object",
      properties: {
        countries: { type: "array", items: { type: "string" }, description: "ISO country codes, e.g. ['US'], ['US','GB']" },
        states: { type: "array", items: { type: "string" }, description: "US state codes, e.g. ['TX','CA','NY']" },
        partnerDesignations: { type: "array", items: { type: "string" }, description: "Badges: 'security', 'data_ai', 'azure_infra', 'modern_work', 'business_apps', 'azure_expert_msp'" },
        serviceTypes: { type: "array", items: { type: "string" }, description: "e.g. ['MSP'], ['Consulting'], ['ISV']" },
        requireEmail: { type: "boolean", description: "Require verified corporate email (default true)" },
        requirePhone: { type: "boolean", description: "Require phone number" },
        maxItems: { type: "number", description: "Max enriched companies to return (default 25)" },
      },
    },
  },
  {
    name: "search_us_sec_rias",
    description: "Search 40,000+ US SEC & State Registered Investment Advisers (RIAs), Family Offices & VC/Hedge Fund Advisers (Form ADV) with live corporate emails, LinkedIn URLs & AUM ($).",
    inputSchema: {
      type: "object",
      properties: {
        states: { type: "array", items: { type: "string" }, description: "2-letter US state codes, e.g. ['NY','CA','FL']" },
        minAumUsd: { type: "number", description: "Minimum Regulatory AUM in USD (e.g. 100000000 for $100M+)" },
        onlyHnwAdvisers: { type: "boolean", description: "Only wealth managers with High-Net-Worth clients" },
        onlyPrivateFundManagers: { type: "boolean", description: "Only VC/PE/Hedge fund advisers" },
        onlyWithEmail: { type: "boolean", description: "Require verified corporate email" },
        maxItems: { type: "number", description: "Max leads to return (default 25)" },
      },
    },
  },
  {
    name: "run_b2b_registry_scraper",
    description: "Run any of SK Data Labs' 28 official B2B registry scrapers.",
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

async function handleToolCall(name, args) {
  if (name === "list_b2b_registries") {
    return { content: [{ type: "text", text: JSON.stringify({ provider: "SK Data Labs", storefront: "https://apify.com/skdatalabs", registries: REGISTRIES }, null, 2) }] };
  }
  const token = process.env.APIFY_TOKEN || "";
  if (!token) {
    return { isError: true, content: [{ type: "text", text: "Missing APIFY_TOKEN env var. Get $5/mo free credit at https://console.apify.com/settings/integrations" }] };
  }
  if (name === "search_microsoft_partners") {
    const payload = Object.assign({ maxItems: 25, countries: ["US"], enrichWebsiteContacts: true, requireEmail: true }, args || {});
    const rows = await postJson(`https://api.apify.com/v2/acts/skdatalabs~microsoft-solutions-partners-cybersecurity-msp-scraper/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`, payload);
    return { content: [{ type: "text", text: JSON.stringify(rows, null, 2) }] };
  }
  if (name === "search_us_sec_rias") {
    const payload = Object.assign({ maxItems: 25, includeSecRia: true, enrichWebsiteContacts: true, sortBy: "aum_desc" }, args || {});
    const rows = await postJson(`https://api.apify.com/v2/acts/skdatalabs~us-sec-investment-advisers-ria-scraper/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`, payload);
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
      send({ jsonrpc: "2.0", id: req.id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "skdatalabs-b2b-mcp", version: "1.1.1" } } });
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
