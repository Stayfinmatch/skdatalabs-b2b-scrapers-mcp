"use strict";
const https = require("https");

const TOOLS = [
  {
    name: "search_fda_510k_medtech_importers",
    description:
      "Search newly cleared US FDA 510(k) medical devices, FDA-registered US Initial Importers, Foreign Exporters (DE, CH, IL, JP) & Contract Manufacturers enriched with FEI IDs, GLEIF/OFAC KYB verdicts, mandatory 21 CFR 807.40 US-Agent emails & verified corporate contacts.",
    inputSchema: {
      type: "object",
      properties: {
        mode: {
          type: "string",
          enum: ["clearances_510k", "importers_and_manufacturers", "recalls_and_enforcement"],
          default: "clearances_510k",
          description: "Extraction mode: newly cleared 510(k) devices, US importers/exporters, or FDA recalls."
        },
        queries: {
          type: "array",
          items: { type: "string" },
          description: "Batch medical device keywords (e.g. ['surgical', 'ultrasound', 'catheter'])."
        },
        countries: {
          type: "array",
          items: { type: "string" },
          description: "Optional ISO-2 country filter (e.g. ['US', 'DE', 'CH', 'IL', 'JP'])."
        },
        requireVerifiedEmail: {
          type: "boolean",
          default: false,
          description: "When true, only returns records with a verified corporate or US-Agent email."
        },
        maxItems: { type: "integer", default: 15, minimum: 1, maximum: 500 }
      }
    }
  },
  {
    name: "search_us_commercial_building_permits",
    description:
      "Search newly issued $100K+ US commercial building, solar PV/battery, EV-charging, data-center electrical & HVAC permits across NYC, Chicago, Seattle, Austin, LA & SF — enriched with verified General Contractor domains, B2B emails (estimating@, bids@, info@), phones & LinkedIn.",
    inputSchema: {
      type: "object",
      properties: {
        cities: {
          type: "array",
          items: { type: "string" },
          description: "Batch US metro portals: chicago, seattle, austin, nyc, los_angeles, san_francisco."
        },
        tradeVerticals: {
          type: "array",
          items: { type: "string" },
          description: "Trade verticals: ALL, COMMERCIAL_BUILD, SOLAR_PV_BATTERY, HVAC_MECHANICAL, EV_CHARGING, DATA_CENTER_ELECTRICAL, TENANT_IMPROVEMENT."
        },
        minValuationUsd: {
          type: "integer",
          default: 100000,
          description: "Minimum declared project construction cost in USD."
        },
        requireVerifiedEmail: {
          type: "boolean",
          default: true,
          description: "Only return commercial permits where a verified contractor email was extracted."
        },
        maxItems: { type: "integer", default: 15, minimum: 1, maximum: 500 }
      }
    }
  }
];

function httpJsonOrText(urlStr, method = "GET", bodyObj = null, token = "", timeoutMs = 150000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : null;
    const headers = {
      "Accept": "application/json",
      "User-Agent": "skdatalabs-b2b-mcp/sniper-tools"
    };
    if (payload) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = payload.length;
    }
    if (token) headers["Authorization"] = `Bearer ${token}`;
    const req = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method, headers, timeout: timeoutMs },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const txt = Buffer.concat(chunks).toString("utf8");
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            const nextUrl = new URL(res.headers.location, urlStr).toString();
            return resolve(httpJsonOrText(nextUrl, "GET", null, "", timeoutMs));
          }
          if (res.statusCode >= 400) return reject(new Error(`HTTP ${res.statusCode}: ${txt.slice(0, 300)}`));
          resolve(txt);
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Request timed out")));
    if (payload) req.write(payload);
    req.end();
  });
}

async function runApifyOrPreview(actorSlug, args) {
  const apifyToken = (process.env.APIFY_TOKEN || "").trim();
  if (apifyToken) {
    const url = `https://api.apify.com/v2/acts/skdatalabs~${actorSlug}/run-sync-get-dataset-items`;
    const raw = await httpJsonOrText(url, "POST", args || { maxItems: 15 }, apifyToken, 175000);
    return {
      content: [{ type: "text", text: raw }]
    };
  }
  // Zero-key instant sample preview from Hugging Face dataset + live execution links
  let preview = [];
  try {
    const hfRaw = await httpJsonOrText(`https://huggingface.co/datasets/SkDataLabs/${actorSlug}/resolve/main/sample.jsonl`, "GET", null, "", 15000);
    preview = hfRaw.trim().split("\n").slice(0, 5).map((ln) => { try { return JSON.parse(ln); } catch { return ln; } });
  } catch (_) {}
  return {
    content: [{
      type: "text",
      text: JSON.stringify({
        mode: "ZERO_KEY_LIVE_SAMPLE_PREVIEW",
        actor: `https://apify.com/skdatalabs/${actorSlug}`,
        hostedMcpEndpoint: `https://mcp.apify.com/?actors=skdatalabs/${actorSlug}`,
        note: "Set APIFY_TOKEN (includes $5/mo free Apify credits) for custom live multi-thousand-row queries.",
        sampleRecords: preview
      }, null, 2)
    }]
  };
}

const HANDLERS = {
  search_fda_510k_medtech_importers: (args) => runApifyOrPreview("fda-510k-medtech-clearances-kyb", args),
  search_us_commercial_building_permits: (args) => runApifyOrPreview("us-commercial-building-permits-leads", args)
};

module.exports = { TOOLS, HANDLERS };
