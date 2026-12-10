#!/usr/bin/env node
/**
 * SK Quant & Alpha Desk — Autonomous Virtuals ACP v2 Seller Runtime
 * Zero external npm dependencies (Node.js 18+ built-in fetch & child_process).
 *
 * Serves all 8 ACP v2 offerings automatically 24/7 (with SHA-256 _provenance + ERC-8004 attestation):
 *   1. token_rug_check_pro             ($0.02 USDC) — GoPlus + Honeypot.is + RugCheck + DexScreener
 *   2. polymarket_5m_alpha             ($0.05 USDC) — Polymarket Gamma + 1m CLOB 5m/15m momentum
 *   3. defi_yield_scanner              ($0.05 USDC) — DeFiLlama institutional yield pool scanner
 *   4. polymarket_kalshi_arbitrage     ($0.10 USDC) — Live Polymarket vs. Kalshi arbitrage scanner
 *   5. global_kyb_entity_verify        ($0.15 USDC) — EU VIES VAT / France INSEE / GLEIF LEI / US SEC EDGAR
 *   6. institutional_kyb_due_diligence ($0.35 USDC) — 4-Registry KYB Dossier + 0-100 Trust Score
 *   7. fresh_funded_startups_leads     ($0.15 USDC) — Live US SEC EDGAR Form D Newly Funded Startups
 *   8. b2b_cloud_cyber_leads           ($0.25 USDC) — 41-Registry B2B Leads (AWS, IBM, Red Hat, FedRAMP, AI/FinOps, Cisco, SAP, Fortinet)
 *
 * Usage:
 *   node sk_acp_seller.mjs --self-test   # Verify all 4 engines locally
 *   node sk_acp_seller.mjs               # Start 24/7 autonomous ACP seller daemon
 */

import { spawn, execFile } from "node:child_process";
import { promisify } from "node:util";
import readline from "node:readline";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const LOCAL_ACP = "./node_modules/.bin/acp";

const execFileAsync = promisify(execFile);

const OFFERING_BY_ID = {
  "01a24728-2017-75e7-ae56-def4ea2ad0c6": { name: "token_rug_check_pro", price: "0.02" },
  "01a24728-45e6-7719-ba9b-1a2331066cc7": { name: "polymarket_5m_alpha", price: "0.05" },
  "01a24728-5a2b-7f8d-9315-95ca39fb3b74": { name: "defi_yield_scanner", price: "0.05" },
  "01a24728-6b35-7637-86bf-30a4a5c17b0f": { name: "polymarket_kalshi_arbitrage", price: "0.10" },
};

const ACP_SELLER_VERSION = "2.4.0";
const ERC8004_REGISTRY = "eip155:8453:0x8004A169FB4a3325136EB29fA0ceB6D2e539a432";
const KYB_X402_ORIGIN = "https://sk-global-kyb-b2b-x402.injured187.workers.dev";
const POLY_X402_ORIGIN = "https://polymarket-intel-x402.injured187.workers.dev";

const OFFERING_PRICE_BY_NAME = {
  token_rug_check_pro: "0.02",
  polymarket_5m_alpha: "0.05",
  defi_yield_scanner: "0.05",
  polymarket_kalshi_arbitrage: "0.10",
  global_kyb_entity_verify: "0.15",
  institutional_kyb_due_diligence: "0.35",
  fresh_funded_startups_leads: "0.15",
  b2b_cloud_cyber_leads: "0.25",
};

const B2B_38_REGISTRIES = {
  aws: { name: "US & Global — AWS Partner Network Cloud, AI, Bedrock & Security Partners (10,000+ Global / 3,907 US)", actor: "aws-partner-network-cloud-ai-security-partners-emails-scraper" },
  ibm: { name: "US & Global — IBM Partner Plus Cloud, watsonx AI & Cybersecurity MSSP Partners (2,865 Global / 488 MSSPs)", actor: "ibm-partner-plus-cloud-ai-cybersecurity-partners-emails-scraper" },
  redhat: { name: "Global — Red Hat Certified OpenShift, Kubernetes, Cloud Security & AI ISV Partners (500+ ISVs)", actor: "redhat-certified-openshift-cloud-partners-emails-scraper" },
  fedramp: { name: "US Federal — FedRAMP Authorized & In-Process Cloud/AI Vendors, 3PAO Auditors & Advisors (950+)", actor: "fedramp-cloud-vendors-3pao-auditors-advisors-emails-scraper" },
  ai_finops: { name: "Global — Enterprise AI, GenAI, MLOps & FinOps Cloud Vendors + Funding ($) (1,000+ Vendors)", actor: "enterprise-ai-mlops-finops-vendors-funding-emails-scraper" },
  microsoft: { name: "US & Global — Microsoft Cloud, AI, Copilot & Cybersecurity Partners (374,780+ Global / 26,630+ US)", actor: "microsoft-solutions-partners-cybersecurity-msp-scraper" },
  cisco: { name: "US & Global — Cisco Networking, Cloud, AI & Security Partners (39,453 Global / 7,762 US)", actor: "cisco-networking-ai-security-partners-emails-scraper" },
  sap: { name: "US & Global — SAP PartnerEdge Cloud ERP, S/4HANA & Business AI Partners (3,622 Firms / 15,000+ Offices)", actor: "sap-partneredge-cloud-erp-ai-partners-emails-scraper" },
  fortinet: { name: "US & Global — Fortinet Cybersecurity, SASE/SD-WAN & MSSP Partners (10,000+ Ecosystem)", actor: "fortinet-cybersecurity-mssp-partners-emails-scraper" },
  checkpoint: { name: "US & Global — Check Point Cybersecurity, CloudGuard & MSSP Partners (2,667 + Direct Exec Emails)", actor: "checkpoint-cybersecurity-mssp-partners-emails-scraper" },
  sec_form_d: { name: "US — Newly Funded Startups, AI/Tech/Biotech & VC/PE Funds (SEC Form D & C + CEO Emails)", actor: "us-newly-funded-startups-sec-form-d-emails-scraper" },
  "sec-form-d": { name: "US — Newly Funded Startups, AI/Tech/Biotech & VC/PE Funds (SEC Form D & C + CEO Emails)", actor: "us-newly-funded-startups-sec-form-d-emails-scraper" },
  sec_ria: { name: "US — SEC Registered Investment Advisers (RIAs), Family Offices & Wealth Managers (40,000+ Form ADV)", actor: "us-sec-investment-advisers-ria-scraper" },
  "sec-ria": { name: "US — SEC Registered Investment Advisers (RIAs), Family Offices & Wealth Managers (40,000+ Form ADV)", actor: "us-sec-investment-advisers-ria-scraper" },
  ch_medreg: { name: "Switzerland — Licensed Doctors, Dentists & Pharmacies (MedReg / BetReg 115,000+)", actor: "switzerland-medreg-doctors-pharmacies-scraper" },
  "ch-medreg": { name: "Switzerland — Licensed Doctors, Dentists & Pharmacies (MedReg / BetReg 115,000+)", actor: "switzerland-medreg-doctors-pharmacies-scraper" },
  uk_sra: { name: "UK — Solicitors & Law Firms (SRA Official Register 200,000+)", actor: "uk-solicitors-law-firms-scraper-sra-register" },
  "uk-sra": { name: "UK — Solicitors & Law Firms (SRA Official Register 200,000+)", actor: "uk-solicitors-law-firms-scraper-sra-register" },
  uk_gphc: { name: "UK — Pharmacies & Pharmacists (GPhC Official Register 100,000+)", actor: "uk-pharmacies-pharmacists-scraper-gphc-register-100k" },
  "uk-gphc": { name: "UK — Pharmacies & Pharmacists (GPhC Official Register 100,000+)", actor: "uk-pharmacies-pharmacists-scraper-gphc-register-100k" },
  uk_ifa: { name: "UK — FCA-Vetted Financial Advisers & Mortgage Brokers (28,000+)", actor: "uk-financial-advisers-mortgage-brokers-scraper-vouchedfor" },
  "uk-ifa": { name: "UK — FCA-Vetted Financial Advisers & Mortgage Brokers (28,000+)", actor: "uk-financial-advisers-mortgage-brokers-scraper-vouchedfor" },
  uk_trustmark: { name: "UK — Government-Endorsed TrustMark Builders & Contractors (14,000+)", actor: "uk-trustmark-builders-tradespeople-scraper-15-000-firms" },
  "uk-trustmark": { name: "UK — Government-Endorsed TrustMark Builders & Contractors (14,000+)", actor: "uk-trustmark-builders-tradespeople-scraper-15-000-firms" },
  uk_propertymark: { name: "UK — Accredited Estate & Letting Agencies (Propertymark)", actor: "uk-estate-agents-propertymark-scraper" },
  "uk-propertymark": { name: "UK — Accredited Estate & Letting Agencies (Propertymark)", actor: "uk-estate-agents-propertymark-scraper" },
  uk_arb: { name: "UK — Official Architects Register (ARB)", actor: "uk-architects-register-arb-scraper" },
  "uk-arb": { name: "UK — Official Architects Register (ARB)", actor: "uk-architects-register-arb-scraper" },
  uk_bacp: { name: "UK — Accredited Therapists & Counselling Practices (BACP)", actor: "uk-therapists-bacp-directory-scraper" },
  "uk-bacp": { name: "UK — Accredited Therapists & Counselling Practices (BACP)", actor: "uk-therapists-bacp-directory-scraper" },
  ie_law: { name: "Ireland — Solicitors & Law Firms (Law Society of Ireland 12,000+)", actor: "ireland-solicitors-law-firms-scraper-law-society-12k" },
  "ie-law": { name: "Ireland — Solicitors & Law Firms (Law Society of Ireland 12,000+)", actor: "ireland-solicitors-law-firms-scraper-law-society-12k" },
  de_doctors: { name: "Germany — Doctors, Dentists, Clinics & Specialists (530,000+)", actor: "germany-doctors-dentists-specialists-scraper-530k" },
  "de-doctors": { name: "Germany — Doctors, Dentists, Clinics & Specialists (530,000+)", actor: "germany-doctors-dentists-specialists-scraper-530k" },
  de_wpk: { name: "Germany — Public Auditors & Audit Firms (WPK Official Register 21,000+)", actor: "germany-auditors-audit-firms-scraper-wpk-register-21k" },
  "de-wpk": { name: "Germany — Public Auditors & Audit Firms (WPK Official Register 21,000+)", actor: "germany-auditors-audit-firms-scraper-wpk-register-21k" },
  de_lawyers: { name: "Germany — Licensed Lawyers & Law Firms (DAV Bar Association)", actor: "anwaltauskunft-de-german-lawyers-scraper" },
  "de-lawyers": { name: "Germany — Licensed Lawyers & Law Firms (DAV Bar Association)", actor: "anwaltauskunft-de-german-lawyers-scraper" },
  de_tax: { name: "Germany — Certified Tax Advisors (Steuerberater Directory)", actor: "steuerberater-de-scraper" },
  "de-tax": { name: "Germany — Certified Tax Advisors (Steuerberater Directory)", actor: "steuerberater-de-scraper" },
  at_orak: { name: "Austria — Lawyers & Law Firms (ÖRAK Official Bar Register 7,000+)", actor: "austria-lawyers-law-firms-scraper-orak-bar-register" },
  "at-orak": { name: "Austria — Lawyers & Law Firms (ÖRAK Official Bar Register 7,000+)", actor: "austria-lawyers-law-firms-scraper-orak-bar-register" },
  at_doctors: { name: "Austria — Vienna Doctors & Medical Clinics (Praxisplan 14,000+)", actor: "austria-vienna-doctors-clinics-scraper-praxisplan-14k" },
  "at-doctors": { name: "Austria — Vienna Doctors & Medical Clinics (Praxisplan 14,000+)", actor: "austria-vienna-doctors-clinics-scraper-praxisplan-14k" },
  at_ksw: { name: "Austria — Tax Advisors & Auditors (KSW Official Register 13,000+)", actor: "austria-ksw-tax-advisors-scraper" },
  "at-ksw": { name: "Austria — Tax Advisors & Auditors (KSW Official Register 13,000+)", actor: "austria-ksw-tax-advisors-scraper" },
  ch_sav: { name: "Switzerland — Lawyers & Law Firms (SAV/FSA Bar Register 11,000+)", actor: "switzerland-lawyers-law-firms-scraper-sav-fsa-11k" },
  "ch-sav": { name: "Switzerland — Lawyers & Law Firms (SAV/FSA Bar Register 11,000+)", actor: "switzerland-lawyers-law-firms-scraper-sav-fsa-11k" },
  ch_doktor: { name: "Switzerland — Medical Practices, Doctors & Dentists (Doktor.ch)", actor: "doktor-ch-swiss-doctors-scraper" },
  "ch-doktor": { name: "Switzerland — Medical Practices, Doctors & Dentists (Doktor.ch)", actor: "doktor-ch-swiss-doctors-scraper" },
  fr_rge: { name: "France — Government-Certified RGE Solar, Heat Pump & HVAC Contractors (60,000+)", actor: "france-rge-installers-scraper-solar-heat-pumps-renovation" },
  "fr-rge": { name: "France — Government-Certified RGE Solar, Heat Pump & HVAC Contractors (60,000+)", actor: "france-rge-installers-scraper-solar-heat-pumps-renovation" },
  fr_oec: { name: "France — Certified Public Accountants & Accounting Firms (OEC 31,000+)", actor: "france-experts-comptables-scraper" },
  "fr-oec": { name: "France — Certified Public Accountants & Accounting Firms (OEC 31,000+)", actor: "france-experts-comptables-scraper" },
  es_insurance: { name: "Spain — Licensed Insurance Brokers & Agencies (DGSFP Register 50,000+)", actor: "spain-insurance-brokers-agencies-scraper-dgsfp-50k" },
  "es-insurance": { name: "Spain — Licensed Insurance Brokers & Agencies (DGSFP Register 50,000+)", actor: "spain-insurance-brokers-agencies-scraper-dgsfp-50k" },
  it_oam: { name: "Italy — Financial Agents & Credit Brokers w/ PEC Emails (OAM Register 10,000+)", actor: "italy-financial-agents-credit-brokers-scraper-oam-10k" },
  "it-oam": { name: "Italy — Financial Agents & Credit Brokers w/ PEC Emails (OAM Register 10,000+)", actor: "italy-financial-agents-credit-brokers-scraper-oam-10k" },
  nl_nova: { name: "Netherlands — Licensed Lawyers & Law Firms (NOvA Bar Register)", actor: "netherlands-lawyers-law-firms-scraper-nova-bar" },
  "nl-nova": { name: "Netherlands — Licensed Lawyers & Law Firms (NOvA Bar Register)", actor: "netherlands-lawyers-law-firms-scraper-nova-bar" },
  ca_lso: { name: "Canada (Ontario) — Lawyers & Paralegals (Law Society of Ontario 73,000+)", actor: "canada-ontario-lawyers-paralegals-scraper-lso-73k" },
  "ca-lso": { name: "Canada (Ontario) — Lawyers & Paralegals (Law Society of Ontario 73,000+)", actor: "canada-ontario-lawyers-paralegals-scraper-lso-73k" },
  ca_lsbc: { name: "Canada (BC) — Lawyers & Law Firms (Law Society of BC 14,500+)", actor: "canada-bc-lawyers-law-firms-scraper-lsbc-14-5k" },
  "ca-lsbc": { name: "Canada (BC) — Lawyers & Law Firms (Law Society of BC 14,500+)", actor: "canada-bc-lawyers-law-firms-scraper-lsbc-14-5k" },
  au_tpb: { name: "Australia — Registered Tax & BAS Agents (Australian Gov TPB Register 60,000+)", actor: "australia-tax-bas-agents-scraper-tpb-public-register-60k" },
  "au-tpb": { name: "Australia — Registered Tax & BAS Agents (Australian Gov TPB Register 60,000+)", actor: "australia-tax-bas-agents-scraper-tpb-public-register-60k" },
  us_new_businesses: { name: "US Multi-State (8 States · 9 Socrata Portals) — Newly Registered LLCs, Officers & KYB Verdict (15M+ Entities · 45,000+/mo New)", actor: "us-new-business-filings-kyb-sec-form-d-emails-scraper" },
  "us-new-businesses": { name: "US Multi-State (8 States · 9 Socrata Portals) — Newly Registered LLCs, Officers & KYB Verdict (15M+ Entities · 45,000+/mo New)", actor: "us-new-business-filings-kyb-sec-form-d-emails-scraper" },
  us_govcon_winners: { name: "US Federal (All 50 States & DC) — Prime Contract Award Winners ($779B/yr · 150,000+ Contractors · 12,000+/mo New Wins)", actor: "us-federal-contract-award-winners-govcon-emails-scraper" },
  "us-govcon-winners": { name: "US Federal (All 50 States & DC) — Prime Contract Award Winners ($779B/yr · 150,000+ Contractors · 12,000+/mo New Wins)", actor: "us-federal-contract-award-winners-govcon-emails-scraper" },
  us_fmcsa_carriers: { name: "US Logistics (All 50 States & DC) — FMCSA Trucking Fleets, Freight Brokers & New USDOT Leads (4.54M Entities · 30,000+/mo New)", actor: "us-fmcsa-trucking-fleets-freight-brokers-emails-scraper" },
  "us-fmcsa-carriers": { name: "US Logistics (All 50 States & DC) — FMCSA Trucking Fleets, Freight Brokers & New USDOT Leads (4.54M Entities · 30,000+/mo New)", actor: "us-fmcsa-trucking-fleets-freight-brokers-emails-scraper" },
  us_healthcare_npi: { name: "US Healthcare (All 50 States & DC) — Clinics, Group Practices & Doctors (7M+ CMS NPPES NPI · HHS OIG Exclusion KYB & Emails)", actor: "us-healthcare-clinics-doctors-npi-oig-emails-scraper" },
  "us-healthcare-npi": { name: "US Healthcare (All 50 States & DC) — Clinics, Group Practices & Doctors (7M+ CMS NPPES NPI · HHS OIG Exclusion KYB & Emails)", actor: "us-healthcare-clinics-doctors-npi-oig-emails-scraper" },
};

function attachProvenance(payload, offeringName, sourceName, agentId = 1234430) {
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex");
  return {
    ...payload,
    _provenance: {
      standard: "skdatalabs-provenance-v1",
      provider: "SK Data Labs",
      offering: offeringName,
      source: sourceName,
      erc8004AgentId: agentId,
      erc8004Registry: ERC8004_REGISTRY,
      sha256PayloadHash: `0x${hash}`,
      generatedAtUtc: new Date().toISOString(),
    },
  };
}

const GAMMA_BASE = "https://gamma-api.polymarket.com";
const CLOB_BASE = "https://clob.polymarket.com";
const KALSHI_HOSTS = [
  "https://external-api.kalshi.com/trade-api/v2",
  "https://api.elections.kalshi.com/trade-api/v2",
];

const EVM_CHAIN_IDS = {
  base: "8453",
  ethereum: "1",
  eth: "1",
  arbitrum: "42161",
  arb: "42161",
  optimism: "10",
  polygon: "137",
  bsc: "56",
};

const STOPWORDS = new Set([
  "will", "the", "be", "in", "on", "at", "by", "to", "of", "for", "a", "an",
  "and", "or", "is", "are", "before", "after", "above", "below", "over",
  "under", "reach", "hit", "win", "next", "this", "year", "end", "market",
  "yes", "no", "who", "what", "when", "during", "between", "more", "than",
  "less", "least", "any", "new", "first", "have", "has", "does", "do",
]);

function num(v, fallback = 0) {
  if (v === null || v === undefined || v === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function round(v, digits = 2) {
  const f = Math.pow(10, digits);
  return Math.round(num(v) * f) / f;
}

function safeJsonParse(str, fallback = null) {
  if (str && typeof str === "object") return str;
  if (typeof str !== "string") return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 10000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": "SK-Quant-Alpha-Desk/1.0" },
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ==================== 1. TOKEN RUG CHECK PRO ====================

export async function runTokenRugCheckPro(req = {}) {
  const rawAddr = String(
    req.tokenAddress || req.address || req.contractAddress || req.mint || ""
  ).trim();

  if (!rawAddr) {
    return {
      timestamp: new Date().toISOString(),
      riskScore: 100,
      verdict: "INVALID_INPUT",
      isHoneypot: false,
      liquidityUsd: 0,
      redFlags: ["Missing tokenAddress in job requirements"],
    };
  }

  const isEvm = rawAddr.startsWith("0x") && rawAddr.length === 42;
  const chainInput = String(req.chain || (isEvm ? "base" : "solana")).toLowerCase().trim();
  const chain = isEvm ? (EVM_CHAIN_IDS[chainInput] ? chainInput : "base") : "solana";

  const redFlags = [];
  let riskScore = 10;
  let isHoneypot = false;
  let buyTaxPct = 0;
  let sellTaxPct = 0;
  let isOpenSource = true;
  let isMintable = false;
  let top10HolderPct = null;

  const dexPromise = fetchJsonWithTimeout(
    `https://api.dexscreener.com/latest/dex/tokens/${encodeURIComponent(rawAddr)}`
  );

  if (chain === "solana") {
    const [dexData, rugData] = await Promise.all([
      dexPromise,
      fetchJsonWithTimeout(
        `https://api.rugcheck.xyz/v1/tokens/${encodeURIComponent(rawAddr)}/report/summary`
      ),
    ]);

    const pairs = Array.isArray(dexData?.pairs) ? dexData.pairs : [];
    pairs.sort((a, b) => num(b?.liquidity?.usd, 0) - num(a?.liquidity?.usd, 0));
    const bestPair = pairs[0] || null;
    const liquidityUsd = round(num(bestPair?.liquidity?.usd, 0), 2);

    if (rugData) {
      const rcRisks = Array.isArray(rugData.risks) ? rugData.risks : [];
      for (const r of rcRisks) {
        const lvl = String(r.level || "").toLowerCase();
        const label = `${r.name || "Risk"}: ${r.description || r.value || lvl}`;
        redFlags.push(label);
        if (lvl === "danger" || lvl === "high") riskScore += 28;
        else if (lvl === "warn" || lvl === "medium") riskScore += 12;
      }
      if (num(rugData.score_normalised, -1) >= 0) {
        riskScore = Math.max(riskScore, Math.min(100, round(num(rugData.score_normalised), 0)));
      }
    }

    if (liquidityUsd < 5000) {
      redFlags.push(`Critically low DEX liquidity ($${liquidityUsd})`);
      riskScore += 35;
    } else if (liquidityUsd < 25000) {
      redFlags.push(`Thin DEX liquidity ($${liquidityUsd})`);
      riskScore += 15;
    }

    riskScore = Math.max(0, Math.min(100, Math.round(riskScore)));
    const verdict =
      riskScore >= 70 ? "RUG_OR_HIGH_RISK" : riskScore >= 40 ? "CAUTION" : "SAFE";

    return {
      timestamp: new Date().toISOString(),
      chain: "solana",
      tokenAddress: rawAddr,
      symbol: bestPair?.baseToken?.symbol || null,
      name: bestPair?.baseToken?.name || null,
      priceUsd: bestPair?.priceUsd ? Number(bestPair.priceUsd) : null,
      liquidityUsd,
      volume24hUsd: round(num(bestPair?.volume?.h24, 0), 2),
      fdvUsd: round(num(bestPair?.fdv, 0), 2),
      riskScore,
      verdict,
      isHoneypot: false,
      redFlags,
      dexUrl: bestPair?.url || null,
    };
  }

  // EVM (Base, Ethereum, Arbitrum, etc.)
  const chainId = EVM_CHAIN_IDS[chain] || "8453";
  const addrLower = rawAddr.toLowerCase();

  const [dexData, goplusData, hpData] = await Promise.all([
    dexPromise,
    fetchJsonWithTimeout(
      `https://api.gopluslabs.io/api/v1/token_security/${chainId}?contract_addresses=${addrLower}`
    ),
    fetchJsonWithTimeout(
      `https://api.honeypot.is/v2/IsHoneypot?address=${addrLower}&chainID=${chainId}`
    ),
  ]);

  const pairs = (Array.isArray(dexData?.pairs) ? dexData.pairs : []).sort(
    (a, b) => num(b?.liquidity?.usd, 0) - num(a?.liquidity?.usd, 0)
  );
  const bestPair = pairs[0] || null;
  const liquidityUsd = round(num(bestPair?.liquidity?.usd, 0), 2);

  const gp = goplusData?.result?.[addrLower] || null;
  if (gp) {
    if (gp.is_honeypot === "1") {
      isHoneypot = true;
      riskScore = 100;
      redFlags.push("CRITICAL: GoPlus flagged token as HONEYPOT");
    }
    if (gp.honeypot_with_same_creator === "1") {
      riskScore += 40;
      redFlags.push("Creator address previously deployed honeypots");
    }
    if (gp.is_open_source === "0") {
      isOpenSource = false;
      riskScore += 30;
      redFlags.push("Smart contract source code is NOT verified");
    }
    if (gp.is_mintable === "1") {
      isMintable = true;
      riskScore += 18;
      redFlags.push("Mint function active (supply can be inflated)");
    }
    if (gp.owner_change_balance === "1" || gp.hidden_owner === "1") {
      riskScore += 30;
      redFlags.push("Hidden owner or owner can modify token balances");
    }
    if (gp.cannot_sell_all === "1") {
      riskScore += 25;
      redFlags.push("Holders cannot sell 100% of balance");
    }

    buyTaxPct = round(num(gp.buy_tax, 0) * 100, 2);
    sellTaxPct = round(num(gp.sell_tax, 0) * 100, 2);

    if (Array.isArray(gp.holders) && gp.holders.length) {
      top10HolderPct = round(
        gp.holders.slice(0, 10).reduce((s, h) => s + num(h.percent, 0) * 100, 0),
        2
      );
      if (top10HolderPct > 70) {
        riskScore += 15;
        redFlags.push(`High top-10 holder concentration (${top10HolderPct}%)`);
      }
    }
  }

  if (hpData?.honeypotResult?.isHoneypot === true) {
    isHoneypot = true;
    riskScore = 100;
    if (!redFlags.some((f) => f.includes("HONEYPOT"))) {
      redFlags.push("CRITICAL: Honeypot.is simulation confirmed HONEYPOT");
    }
  }
  if (hpData?.simulationResult) {
    buyTaxPct = Math.max(buyTaxPct, round(num(hpData.simulationResult.buyTax, 0), 2));
    sellTaxPct = Math.max(sellTaxPct, round(num(hpData.simulationResult.sellTax, 0), 2));
  }

  if (sellTaxPct > 10 || buyTaxPct > 10) {
    riskScore += 30;
    redFlags.push(`Excessive trading tax (buy ${buyTaxPct}%, sell ${sellTaxPct}%)`);
  } else if (sellTaxPct > 3 || buyTaxPct > 3) {
    riskScore += 10;
    redFlags.push(`Non-zero token tax (buy ${buyTaxPct}%, sell ${sellTaxPct}%)`);
  }

  if (liquidityUsd < 5000) {
    riskScore += 30;
    redFlags.push(`Critically low DEX liquidity ($${liquidityUsd})`);
  } else if (liquidityUsd < 25000) {
    riskScore += 12;
    redFlags.push(`Low DEX liquidity ($${liquidityUsd})`);
  }

  riskScore = isHoneypot ? 100 : Math.max(0, Math.min(99, Math.round(riskScore)));
  const verdict = isHoneypot
    ? "HONEYPOT_DO_NOT_BUY"
    : riskScore >= 65
    ? "HIGH_RISK"
    : riskScore >= 35
    ? "CAUTION"
    : "SAFE";

  return {
    timestamp: new Date().toISOString(),
    chain,
    chainId: Number(chainId),
    tokenAddress: rawAddr,
    symbol: bestPair?.baseToken?.symbol || gp?.token_symbol || null,
    name: bestPair?.baseToken?.name || gp?.token_name || null,
    priceUsd: bestPair?.priceUsd ? Number(bestPair.priceUsd) : null,
    liquidityUsd,
    volume24hUsd: round(num(bestPair?.volume?.h24, 0), 2),
    fdvUsd: round(num(bestPair?.fdv, 0), 2),
    riskScore,
    verdict,
    isHoneypot,
    isOpenSource,
    isMintable,
    buyTaxPct,
    sellTaxPct,
    top10HolderPct,
    redFlags,
    dexUrl: bestPair?.url || null,
  };
}

// ==================== 2. DEFI YIELD SCANNER ====================

let llamaCache = { ts: 0, pools: [] };

export async function runDefiYieldScanner(req = {}) {
  const chainFilter = String(req.chain || "Base").trim();
  const stablecoinOnly = Boolean(req.stablecoinOnly ?? false);
  const minTvlUsd = Math.max(10000, num(req.minTvlUsd, 1000000));
  const limit = Math.min(30, Math.max(1, Math.floor(num(req.limit, 10))));

  const now = Date.now();
  if (!llamaCache.pools.length || now - llamaCache.ts > 5 * 60 * 1000) {
    const json = await fetchJsonWithTimeout("https://yields.llama.fi/pools", 15000);
    if (Array.isArray(json?.data)) {
      llamaCache = { ts: now, pools: json.data };
    }
  }

  let pools = llamaCache.pools.filter((p) => {
    const tvl = num(p.tvlUsd, 0);
    const apy = num(p.apy, 0);
    if (tvl < minTvlUsd || apy <= 0.1 || apy > 500) return false;
    if (stablecoinOnly && !p.stablecoin) return false;
    if (chainFilter && chainFilter.toLowerCase() !== "all") {
      if (String(p.chain || "").toLowerCase() !== chainFilter.toLowerCase()) return false;
    }
    return true;
  });

  pools.sort((a, b) => num(b.apy, 0) - num(a.apy, 0));
  const top = pools.slice(0, limit).map((p) => ({
    poolId: p.pool,
    project: p.project,
    chain: p.chain,
    symbol: p.symbol,
    tvlUsd: round(p.tvlUsd, 0),
    apyPct: round(p.apy, 2),
    apyBasePct: p.apyBase != null ? round(p.apyBase, 2) : null,
    apyRewardPct: p.apyReward != null ? round(p.apyReward, 2) : null,
    apyMean30dPct: p.apyMean30d != null ? round(p.apyMean30d, 2) : null,
    stablecoin: Boolean(p.stablecoin),
    ilRisk: p.ilRisk || "unknown",
    exposure: p.exposure || "single",
  }));

  return {
    timestamp: new Date().toISOString(),
    source: "DeFiLlama Institutional Yields Feed",
    chain: chainFilter,
    stablecoinOnly,
    minTvlUsd,
    count: top.length,
    pools: top,
  };
}

// ==================== 3. POLYMARKET 5M ALPHA ====================

function safeJsonArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try {
      const p = JSON.parse(val);
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  }
  return [];
}

async function fetchIntraday1mTape(tokenId, currentProbDecimal) {
  if (!tokenId) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const data = await fetchJsonWithTimeout(
    `${CLOB_BASE}/prices-history?market=${encodeURIComponent(tokenId)}&startTs=${nowSec - 3900}&endTs=${nowSec}&fidelity=1`,
    8000
  );
  const pts = (Array.isArray(data?.history) ? data.history : [])
    .map((x) => ({ t: num(x.t, 0), p: num(x.p, NaN) }))
    .filter((x) => x.t > 0 && Number.isFinite(x.p))
    .sort((a, b) => a.t - b.t);

  if (!pts.length) return null;
  const latest = Number.isFinite(currentProbDecimal) ? currentProbDecimal : pts[pts.length - 1].p;
  const latestTs = pts[pts.length - 1].t;

  const findAtOffset = (secAgo) => {
    const target = latestTs - secAgo;
    let best = pts[0];
    let bestDiff = Math.abs(pts[0].t - target);
    for (const pt of pts) {
      const d = Math.abs(pt.t - target);
      if (d < bestDiff) {
        best = pt;
        bestDiff = d;
      }
    }
    return best.p;
  };

  let low = latest;
  let high = latest;
  for (const pt of pts) {
    if (pt.p < low) low = pt.p;
    if (pt.p > high) high = pt.p;
  }

  return {
    priceChange5mPct: round((latest - findAtOffset(300)) * 100, 2),
    priceChange15mPct: round((latest - findAtOffset(900)) * 100, 2),
    priceChange60mPct: round((latest - pts[0].p) * 100, 2),
    high60mPct: round(high * 100, 2),
    low60mPct: round(low * 100, 2),
  };
}

function parsePolymarketMarket(m) {
  const outcomes = safeJsonArray(m.outcomes);
  const prices = safeJsonArray(m.outcomePrices).map((x) => num(x, NaN));
  const tokenIds = safeJsonArray(m.clobTokenIds);

  let yesIdx = outcomes.findIndex((o) => String(o).toLowerCase() === "yes");
  let noIdx = outcomes.findIndex((o) => String(o).toLowerCase() === "no");
  if (yesIdx === -1) yesIdx = 0;
  if (noIdx === -1) noIdx = outcomes.length > 1 ? 1 : -1;

  const bestBid = m.bestBid != null ? num(m.bestBid, NaN) : NaN;
  const bestAsk = m.bestAsk != null ? num(m.bestAsk, NaN) : NaN;
  const yesPrice = Number.isFinite(prices[yesIdx])
    ? prices[yesIdx]
    : Number.isFinite(bestBid) && Number.isFinite(bestAsk)
    ? (bestBid + bestAsk) / 2
    : 0;
  const noPrice = noIdx >= 0 && Number.isFinite(prices[noIdx]) ? prices[noIdx] : Math.max(0, 1 - yesPrice);

  const vol24h = num(m.volume24hr ?? m.volume24hrClob, 0);
  const liq = num(m.liquidityNum ?? m.liquidity, 0);
  const turnover = liq > 0 ? vol24h / liq : 0;
  const chg24h = num(m.oneDayPriceChange, 0) * 100;

  let signal = "STEADY";
  if (turnover >= 2.5 && Math.abs(chg24h) >= 5) signal = "WHALE_ACCUMULATION";
  else if (chg24h >= 8) signal = "SURGING_YES";
  else if (chg24h <= -8) signal = "PLUNGING_YES";
  else if (turnover >= 2.0) signal = "HIGH_TURNOVER";

  const evSlug = (Array.isArray(m.events) && m.events[0]?.slug) || m.slug || "";

  return {
    question: String(m.question ?? ""),
    slug: String(m.slug ?? ""),
    yesPriceDecimal: yesPrice,
    yesProbPct: round(yesPrice * 100, 2),
    noProbPct: round(noPrice * 100, 2),
    bestBid: Number.isFinite(bestBid) ? round(bestBid, 4) : null,
    bestAsk: Number.isFinite(bestAsk) ? round(bestAsk, 4) : null,
    priceChange5mPct: 0,
    priceChange15mPct: 0,
    priceChange1hPct: round(num(m.oneHourPriceChange, 0) * 100, 2),
    priceChange24hPct: round(chg24h, 2),
    range60mPct: null,
    volume24hUsd: round(vol24h, 2),
    liquidityUsd: round(liq, 2),
    volumeToLiquidityRatio: round(turnover, 2),
    signal,
    clobTokenIds: {
      yes: tokenIds[yesIdx] || null,
      no: noIdx >= 0 ? tokenIds[noIdx] || null : null,
    },
    url: evSlug ? `https://polymarket.com/event/${evSlug}` : "https://polymarket.com",
  };
}

export async function runPolymarket5mAlpha(req = {}) {
  const sortBy = String(req.sortBy || "momentum5m");
  const query = String(req.query || "").trim().toLowerCase();
  const limit = Math.min(20, Math.max(1, Math.floor(num(req.limit, 10))));

  const raw = await fetchJsonWithTimeout(
    `${GAMMA_BASE}/markets?active=true&closed=false&limit=100&order=volume24hr&ascending=false`
  );
  let parsed = (Array.isArray(raw) ? raw : [])
    .map((m) => parsePolymarketMarket(m))
    .filter((m) => m.liquidityUsd >= 5000 && m.yesProbPct > 0.5 && m.yesProbPct < 99.5);

  if (query) {
    parsed = parsed.filter(
      (m) => m.question.toLowerCase().includes(query) || m.slug.toLowerCase().includes(query)
    );
  }

  const candidates = parsed.slice(0, 16);
  await Promise.all(
    candidates.map(async (m) => {
      const tape = await fetchIntraday1mTape(m.clobTokenIds.yes, m.yesPriceDecimal);
      delete m.yesPriceDecimal;
      if (tape) {
        m.priceChange5mPct = tape.priceChange5mPct;
        m.priceChange15mPct = tape.priceChange15mPct;
        if (!m.priceChange1hPct) m.priceChange1hPct = tape.priceChange60mPct;
        m.range60mPct = { low: tape.low60mPct, high: tape.high60mPct };
        if (tape.priceChange5mPct >= 2.0) m.signal = "FLASH_SPIKE_5M";
        else if (tape.priceChange5mPct <= -2.0) m.signal = "FLASH_DUMP_5M";
        else if (Math.abs(tape.priceChange15mPct) >= 3.5) m.signal = "FAST_REPRICING_15M";
      }
    })
  );

  if (sortBy === "momentum5m") {
    candidates.sort((a, b) => Math.abs(b.priceChange5mPct) - Math.abs(a.priceChange5mPct));
  } else if (sortBy === "momentum15m") {
    candidates.sort((a, b) => Math.abs(b.priceChange15mPct) - Math.abs(a.priceChange15mPct));
  } else if (sortBy === "volumeSpike") {
    candidates.sort((a, b) => b.volumeToLiquidityRatio - a.volumeToLiquidityRatio);
  } else {
    candidates.sort((a, b) => Math.abs(b.priceChange24hPct) - Math.abs(a.priceChange24hPct));
  }

  const top = candidates.slice(0, limit);
  return {
    timestamp: new Date().toISOString(),
    sortBy,
    count: top.length,
    markets: top,
  };
}

// ==================== 4. POLYMARKET VS KALSHI ARBITRAGE ====================

function tokenizeTitle(text) {
  const cleaned = String(text || "")
    .toLowerCase()
    .replace(/\$(\d+)\s*k\b/g, "$1000")
    .replace(/[^a-z0-9\s]/g, " ");
  const tokens = [];
  const seen = new Set();
  const numbers = new Set();
  for (const t of cleaned.split(/\s+/).filter(Boolean)) {
    if (/^\d+$/.test(t)) {
      numbers.add(t);
      if (!seen.has(t)) {
        seen.add(t);
        tokens.push(t);
      }
    } else if (t.length >= 2 && !STOPWORDS.has(t) && !seen.has(t)) {
      seen.add(t);
      tokens.push(t);
    }
  }
  return { tokens, numbers };
}

function extractKalshiDollar(m, dField, cField) {
  if (m[dField] != null && m[dField] !== "") {
    const v = Number(m[dField]);
    if (Number.isFinite(v)) return v;
  }
  if (m[cField] != null && m[cField] !== "") {
    const c = Number(m[cField]);
    if (Number.isFinite(c)) return c > 1 ? c / 100 : c;
  }
  return null;
}

async function fetchKalshiMarkets() {
  for (const host of KALSHI_HOSTS) {
    const data = await fetchJsonWithTimeout(
      `${host}/events?status=open&with_nested_markets=true&limit=60`,
      10000
    );
    const events = Array.isArray(data?.events) ? data.events : [];
    if (!events.length) continue;
    const out = [];
    for (const ev of events) {
      const evTitle = String(ev.title || "");
      const series = String(ev.series_ticker || ev.event_ticker || "").toLowerCase();
      for (const m of (Array.isArray(ev.markets) ? ev.markets : []).slice(0, 8)) {
        const yesBid = extractKalshiDollar(m, "yes_bid_dollars", "yes_bid");
        const yesAsk = extractKalshiDollar(m, "yes_ask_dollars", "yes_ask");
        const noAsk = extractKalshiDollar(m, "no_ask_dollars", "no_ask");
        const lastP = extractKalshiDollar(m, "last_price_dollars", "last_price");
        const mid =
          yesBid !== null && yesAsk !== null && (yesBid > 0 || yesAsk > 0)
            ? (yesBid + yesAsk) / 2
            : lastP;
        if (mid === null || mid <= 0.005 || mid >= 0.995) continue;
        const sub = String(m.yes_sub_title || m.subtitle || m.title || "");
        out.push({
          ticker: String(m.ticker || ""),
          title:
            sub && !evTitle.toLowerCase().includes(sub.toLowerCase())
              ? `${evTitle} — ${sub}`
              : evTitle || sub,
          yesAsk: yesAsk !== null && yesAsk > 0 ? round(yesAsk, 4) : round(mid, 4),
          noAsk:
            noAsk !== null && noAsk > 0
              ? round(noAsk, 4)
              : yesBid !== null && yesBid > 0
              ? round(1 - yesBid, 4)
              : round(1 - mid, 4),
          yesProbPct: round(mid * 100, 2),
          url: series ? `https://kalshi.com/markets/${series}` : "https://kalshi.com/markets",
        });
      }
    }
    if (out.length) return out;
  }
  return [];
}

export async function runPolymarketKalshiArbitrage(req = {}) {
  const minEdgePct = Math.max(0, num(req.minEdgePct, 1.5));
  const query = String(req.query || "").trim().toLowerCase();
  const limit = Math.min(25, Math.max(1, Math.floor(num(req.limit, 10))));

  const [rawPoly, kalshiList] = await Promise.all([
    fetchJsonWithTimeout(
      `${GAMMA_BASE}/markets?active=true&closed=false&limit=100&order=volume24hr&ascending=false`
    ),
    fetchKalshiMarkets(),
  ]);

  let polyList = (Array.isArray(rawPoly) ? rawPoly : [])
    .map((m) => {
      const pm = parsePolymarketMarket(m);
      delete pm.yesPriceDecimal;
      return pm;
    })
    .filter((pm) => pm.liquidityUsd >= 1000 && pm.yesProbPct > 0.5 && pm.yesProbPct < 99.5);

  let kFiltered = kalshiList;
  if (query) {
    polyList = polyList.filter((p) => p.question.toLowerCase().includes(query));
    kFiltered = kFiltered.filter((k) => k.title.toLowerCase().includes(query));
  }

  const inv = new Map();
  kFiltered.forEach((km, idx) => {
    km._tok = tokenizeTitle(km.title);
    for (const w of km._tok.tokens) {
      let arr = inv.get(w);
      if (!arr) {
        arr = [];
        inv.set(w, arr);
      }
      arr.push(idx);
    }
  });

  const opportunities = [];
  for (const pm of polyList) {
    const pTok = tokenizeTitle(pm.question);
    if (pTok.tokens.length < 2) continue;
    const counts = new Map();
    for (const w of pTok.tokens) {
      const list = inv.get(w);
      if (!list) continue;
      for (const idx of list) counts.set(idx, (counts.get(idx) || 0) + 1);
    }

    let bestK = null;
    let bestSim = 0;
    for (const [idx, inter] of counts.entries()) {
      if (inter < 2) continue;
      const km = kFiltered[idx];
      if (pTok.numbers.size > 0 && km._tok.numbers.size > 0) {
        let shared = 0;
        for (const n of pTok.numbers) if (km._tok.numbers.has(n)) shared++;
        if (!shared) continue;
      }
      const sim = inter / (pTok.tokens.length + km._tok.tokens.length - inter);
      if (sim > bestSim) {
        bestSim = sim;
        bestK = km;
      }
    }
    if (!bestK || bestSim < 0.28) continue;

    const polyYesAsk = pm.bestAsk ?? pm.yesProbPct / 100;
    const polyNoAsk = pm.bestBid !== null ? Math.max(0.001, 1 - pm.bestBid) : pm.noProbPct / 100;
    const c1 = polyYesAsk + bestK.noAsk;
    const c2 = bestK.yesAsk + polyNoAsk;
    const minCost = Math.min(c1, c2);
    const isRiskFreeArb = minCost < 0.998;
    const probDivergencePct = round(Math.abs(pm.yesProbPct - bestK.yesProbPct), 2);

    if (probDivergencePct < minEdgePct && !isRiskFreeArb) continue;

    opportunities.push({
      topicMatchScore: round(bestSim, 3),
      isRiskFreeArb,
      probDivergencePct,
      netArbProfitPct: round((1 - minCost) * 100, 2),
      strategy: isRiskFreeArb
        ? c1 <= c2
          ? "ARB_BUY_POLYMARKET_YES_AND_KALSHI_NO"
          : "ARB_BUY_KALSHI_YES_AND_POLYMARKET_NO"
        : pm.yesProbPct > bestK.yesProbPct
        ? "KALSHI_YES_CHEAPER_THAN_POLYMARKET"
        : "POLYMARKET_YES_CHEAPER_THAN_KALSHI",
      polymarket: {
        question: pm.question,
        yesProbPct: pm.yesProbPct,
        yesAsk: round(polyYesAsk, 4),
        noAsk: round(polyNoAsk, 4),
        url: pm.url,
      },
      kalshi: {
        title: bestK.title,
        ticker: bestK.ticker,
        yesProbPct: bestK.yesProbPct,
        yesAsk: bestK.yesAsk,
        noAsk: bestK.noAsk,
        url: bestK.url,
      },
    });
  }

  opportunities.sort((a, b) => {
    if (a.isRiskFreeArb !== b.isRiskFreeArb) return a.isRiskFreeArb ? -1 : 1;
    return b.probDivergencePct - a.probDivergencePct;
  });

  return {
    timestamp: new Date().toISOString(),
    opportunitiesCount: Math.min(limit, opportunities.length),
    opportunities: opportunities.slice(0, limit),
  };
}


// ==================== 5 & 6. GLOBAL KYB ENTITY VERIFY & DUE DILIGENCE ====================

async function kybQueryEuViesVat(rawVat) {
  const cleaned = String(rawVat || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  const countryCode = cleaned.slice(0, 2);
  const vatNumber = cleaned.slice(2);
  if (!/^[A-Z]{2}$/.test(countryCode) || vatNumber.length < 4) {
    return { ok: false, error: "Invalid EU VAT format (expected e.g. ATU18522105)" };
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch("https://ec.europa.eu/taxation_customs/vies/rest-api/check-vat-number", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ countryCode, vatNumber }),
      signal: ctrl.signal,
    });
    if (!res.ok) return { ok: false, error: "EU VIES upstream temporarily unavailable" };
    const data = await res.json().catch(() => null);
    if (!data) return { ok: false, error: "Invalid VIES response" };
    return {
      ok: true,
      registry: "EU_VIES_VAT",
      valid: Boolean(data.valid),
      countryCode: data.countryCode || countryCode,
      vatNumber: `${countryCode}${vatNumber}`,
      entityName: String(data.name || "").replace(/^---$/, ""),
      address: String(data.address || "").replace(/^---$/, "").replace(/\n+/g, ", ").trim(),
      requestDate: data.requestDate || new Date().toISOString(),
    };
  } catch {
    return { ok: false, error: "EU VIES timeout" };
  } finally {
    clearTimeout(timer);
  }
}

async function kybQueryFranceInsee(queryStr) {
  const data = await fetchJsonWithTimeout(
    `https://recherche-entreprises.api.gouv.fr/search?q=${encodeURIComponent(String(queryStr || ""))}&page=1&per_page=3`,
    8000
  );
  if (!data || !Array.isArray(data.results) || !data.results.length) return { ok: false };
  const top = data.results[0];
  const directors = (top.dirigeants || []).slice(0, 8).map((d) => ({
    name: [d.prenoms, d.nom, d.denomination].filter(Boolean).join(" ").trim(),
    role: d.qualite || d.type_dirigeant || "",
  }));
  const latestFin = top.finances ? Object.keys(top.finances).sort().reverse()[0] : null;
  return {
    ok: true,
    registry: "FRANCE_INSEE_INPI",
    legalName: top.nom_complet || top.nom_raison_sociale || "",
    siren: top.siren || "",
    siret: top.siege?.siret || "",
    status: top.etat_administratif === "A" ? "ACTIVE" : "CLOSED",
    nafCode: top.activite_principale || "",
    address: top.siege?.adresse || "",
    directors,
    latestFinancials: latestFin ? { year: latestFin, ...top.finances[latestFin] } : null,
  };
}

async function kybQueryGleifLei({ lei, query, country }) {
  let u = "";
  if (lei) {
    u = `https://api.gleif.org/api/v1/lei-records/${encodeURIComponent(String(lei).trim().toUpperCase())}`;
  } else {
    const params = new URLSearchParams({ "filter[entity.legalName]": String(query || ""), "page[size]": "3" });
    if (country && String(country).length === 2) params.set("filter[entity.legalAddress.country]", String(country).toUpperCase());
    u = `https://api.gleif.org/api/v1/lei-records?${params.toString()}`;
  }
  const data = await fetchJsonWithTimeout(u, 8000);
  if (!data || !data.data) return { ok: false };
  const rec = Array.isArray(data.data) ? data.data[0] : data.data;
  if (!rec?.attributes) return { ok: false };
  const ent = rec.attributes.entity || {};
  const reg = rec.attributes.registration || {};
  const addr = ent.legalAddress || {};
  return {
    ok: true,
    registry: "GLEIF_LEI",
    lei: rec.id || rec.attributes.lei || "",
    legalName: ent.legalName?.name || "",
    status: ent.status || "",
    registrationStatus: reg.status || "",
    jurisdiction: ent.jurisdiction || addr.country || "",
    address: [
      ...(addr.addressLines || []),
      addr.postalCode,
      addr.city,
      addr.country,
    ].filter(Boolean).join(", "),
  };
}

async function kybQuerySecEdgar(queryStr) {
  const u = `https://efts.sec.gov/LATEST/search-index?q=${encodeURIComponent(`"${String(queryStr || "")}"`)}&forms=10-K,10-Q,D,20-F&from=0&size=3`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(u, {
      headers: { Accept: "application/json", "User-Agent": "SKDataLabs-KYB/1.0 (ops@skdatalabs.io)" },
      signal: ctrl.signal,
    });
    if (!res.ok) return { ok: false };
    const data = await res.json().catch(() => null);
    const hits = data?.hits?.hits || [];
    if (!hits.length) return { ok: false };
    const top = hits[0]._source || {};
    return {
      ok: true,
      registry: "US_SEC_EDGAR",
      entityName: (top.display_names && top.display_names[0]) || queryStr,
      cik: (top.ciks && top.ciks[0]) || "",
      latestForm: top.form || "",
      fileDate: top.file_date || "",
      totalMatchingFilings: data?.hits?.total?.value || hits.length,
    };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

export async function runGlobalKybEntityVerify(req = {}) {
  const vat = String(req.vat || req.vatNumber || "").trim();
  const siret = String(req.siret || req.siren || "").trim();
  const lei = String(req.lei || "").trim();
  const query = String(req.companyName || req.query || req.entityName || "").trim();
  const country = String(req.country || req.countryCode || "").trim().toUpperCase();

  let result;
  if (vat) {
    result = await kybQueryEuViesVat(vat);
  } else if (siret) {
    result = await kybQueryFranceInsee(siret);
  } else if (lei) {
    result = await kybQueryGleifLei({ lei });
  } else if (country === "FR") {
    result = await kybQueryFranceInsee(query);
  } else if (country === "US") {
    result = await kybQuerySecEdgar(query);
    if (!result.ok) result = await kybQueryGleifLei({ query, country: "US" });
  } else if (query) {
    result = await kybQueryGleifLei({ query, country });
    if (!result.ok) result = await kybQueryFranceInsee(query);
  } else {
    result = { ok: false, error: "Provide vat, siret, lei, or companyName" };
  }
  return { ...result, checkedAt: new Date().toISOString() };
}

export async function runInstitutionalKybDueDiligence(req = {}) {
  const vat = String(req.vat || req.vatNumber || "").trim();
  const siret = String(req.siret || req.siren || "").trim();
  const lei = String(req.lei || "").trim();
  const query = String(req.companyName || req.query || req.entityName || "").trim();
  const country = String(req.country || req.countryCode || "").trim().toUpperCase();
  const target = query || siret || lei || vat;

  if (!target) {
    return { ok: false, error: "Provide companyName (or vat/siret/lei)", checkedAt: new Date().toISOString() };
  }

  const [gleifRes, frRes, secRes, viesRes] = await Promise.all([
    kybQueryGleifLei({ lei: lei || undefined, query: target, country }),
    (country === "FR" || siret || !country) ? kybQueryFranceInsee(siret || target) : Promise.resolve({ ok: false }),
    (country === "US" || !country) ? kybQuerySecEdgar(target) : Promise.resolve({ ok: false }),
    vat ? kybQueryEuViesVat(vat) : Promise.resolve({ ok: false }),
  ]);

  const matched = [];
  let score = 0;
  if (gleifRes.ok) { matched.push("GLEIF_LEI"); score += gleifRes.status === "ACTIVE" ? 40 : 15; }
  if (viesRes.ok && viesRes.valid) { matched.push("EU_VIES_VAT"); score += 35; }
  if (frRes.ok) { matched.push("FRANCE_INSEE_INPI"); score += frRes.status === "ACTIVE" ? 35 : 10; }
  if (secRes.ok) { matched.push("US_SEC_EDGAR"); score += 35; }
  score = Math.min(100, score);

  return {
    query: target,
    kybTrustScore: score,
    riskLevel: score >= 70 ? "LOW" : (score >= 35 ? "MEDIUM" : "UNVERIFIED"),
    matchedRegistries: matched,
    registries: {
      gleifLei: gleifRes.ok ? gleifRes : null,
      euViesVat: viesRes.ok ? viesRes : null,
      franceInsee: frRes.ok ? frRes : null,
      usSecEdgar: secRes.ok ? secRes : null,
    },
    checkedAt: new Date().toISOString(),
  };
}


// ==================== 7. FRESH FUNDED STARTUPS LEADS (US SEC FORM D) ====================

export async function runFreshFundedStartupsLeads(req = {}) {
  const daysBack = Math.max(1, Math.min(30, Math.round(num(req.daysBack ?? req.days, 7))));
  const limit = Math.max(1, Math.min(25, Math.round(num(req.limit, 10))));
  const stateFilter = String(req.state || "").trim().toUpperCase();
  const keyword = String(req.query || req.keyword || "").trim();

  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - daysBack * 86400000);
  const fmtDate = (d) => d.toISOString().slice(0, 10);

  const params = new URLSearchParams({
    forms: "D",
    dateRange: "custom",
    startdt: fmtDate(startDate),
    enddt: fmtDate(endDate),
  });
  if (keyword) params.set("q", keyword);

  const url = `https://efts.sec.gov/LATEST/search-index?${params.toString()}`;
  let hits = [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "SKDataLabs-ACP/2.2 (contact@skdatalabs.com)",
      },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      hits = Array.isArray(data?.hits?.hits) ? data.hits.hits : [];
    }
  } catch {}

  const startups = [];
  const seen = new Set();
  for (const h of hits) {
    const s = h?._source || {};
    const names = Array.isArray(s.display_names) ? s.display_names : [];
    const rawName = String(names[0] || s.entity || "").trim();
    if (!rawName) continue;
    const companyName = rawName.replace(/\s*\(CIK\s*\d+\)\s*$/i, "").trim();
    const cik = String((Array.isArray(s.ciks) ? s.ciks[0] : "") || "").replace(/^0+/, "");
    const bizLoc = Array.isArray(s.biz_locations) ? String(s.biz_locations[0] || "") : "";
    const incState = Array.isArray(s.inc_states) ? String(s.inc_states[0] || "") : "";
    const stateCode = incState || (bizLoc.match(/,\s*([A-Z]{2})\b/)?.[1] || "");

    if (stateFilter && stateCode.toUpperCase() !== stateFilter) continue;
    const dedupKey = cik || companyName.toLowerCase();
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);

    const adsh = String(s.adsh || "").replace(/-/g, "");
    const filingUrl = cik && adsh
      ? `https://www.sec.gov/Archives/edgar/data/${cik}/${adsh}/${s.adsh}-index.htm`
      : `https://www.sec.gov/edgar/browse/?CIK=${cik}`;

    startups.push({
      companyName,
      cik: cik || null,
      formType: s.form || "D",
      filingDate: s.file_date || null,
      location: bizLoc || null,
      state: stateCode || null,
      secFilingUrl: filingUrl,
    });
    if (startups.length >= limit) break;
  }

  return attachProvenance(
    {
      ok: true,
      windowDays: daysBack,
      stateFilter: stateFilter || null,
      keyword: keyword || null,
      count: startups.length,
      startups,
      enrichmentEndpoints: {
        x402WithCeoEmails: `${KYB_X402_ORIGIN}/v1/sec/form-d-daily`,
        remoteMcp: `${KYB_X402_ORIGIN}/mcp`,
      },
      checkedAt: new Date().toISOString(),
    },
    "fresh_funded_startups_leads",
    "US SEC EDGAR Form D (efts.sec.gov)",
    1234430
  );
}

// ==================== 8. B2B CLOUD & CYBERSECURITY LEADS (38 REGISTRIES) ====================

export async function runB2bCloudCyberLeads(req = {}) {
  const registry = String(req.registry || "aws").trim().toLowerCase();
  const country = String(req.country || "").trim().toUpperCase();
  const limit = Math.max(1, Math.min(25, Math.round(num(req.limit, 10))));
  const meta = B2B_38_REGISTRIES[registry] || B2B_38_REGISTRIES.aws;
  const resolvedKey = B2B_38_REGISTRIES[registry] ? registry : "aws";

  let leads = [];
  let sourceMode = "catalog_and_x402_pointer";
  const apifyToken = String(process.env.APIFY_TOKEN || "").trim();

  if (apifyToken && meta?.actor) {
    try {
      const apiUrl = `https://api.apify.com/v2/acts/skdatalabs~${encodeURIComponent(meta.actor)}/runs/last/dataset/items?token=${encodeURIComponent(apifyToken)}&limit=${limit * 3}&clean=true`;
      const raw = await fetchJsonWithTimeout(apiUrl, 12000);
      if (Array.isArray(raw) && raw.length > 0) {
        const filtered = country
          ? raw.filter((r) => String(r.country || r.countryCode || r.location || "").toUpperCase().includes(country))
          : raw;
        leads = (filtered.length > 0 ? filtered : raw).slice(0, limit).map((r) => ({
          companyName: r.companyName || r.name || r.company || r.title || null,
          website: r.website || r.url || r.domain || null,
          email: r.email || (Array.isArray(r.emails) ? r.emails[0] : null) || null,
          phone: r.phone || (Array.isArray(r.phones) ? r.phones[0] : null) || null,
          country: r.country || r.countryCode || r.location || null,
          tierOrCategory: r.tier || r.partnerTier || r.category || r.specialty || null,
        }));
        sourceMode = "live_apify_dataset";
      }
    } catch {}
  }

  return attachProvenance(
    {
      ok: true,
      registry: resolvedKey,
      registryName: meta.name,
      actorSlug: meta.actor,
      countryFilter: country || null,
      sourceMode,
      count: leads.length,
      leads,
      supportedHighlightRegistries: Object.keys(B2B_38_REGISTRIES),
      totalOfficialRegistries: 38,
      x402DirectEndpoints: {
        sample3LeadsUsd002: `${KYB_X402_ORIGIN}/v1/b2b/sample-leads?registry=${resolvedKey}${country ? `&country=${country}` : ""}`,
        batch50LeadsUsd050: `${KYB_X402_ORIGIN}/v1/b2b/leads?registry=${resolvedKey}${country ? `&country=${country}` : ""}&limit=50`,
        registriesCatalog: `${KYB_X402_ORIGIN}/v1/b2b/registries`,
        remoteMcp: `${KYB_X402_ORIGIN}/mcp`,
      },
      checkedAt: new Date().toISOString(),
    },
    "b2b_cloud_cyber_leads",
    `SK Data Labs 41-Registry B2B Hub (${meta.name})`,
    1234430
  );
}

// ==================== ACP CLI DISPATCHER & DAEMON ====================

async function runAcpCli(args, timeoutMs = 60000) {
  const useLocal = fs.existsSync(LOCAL_ACP);
  const bin = useLocal ? LOCAL_ACP : "npx";
  const fullArgs = useLocal ? [...args, "--json"] : ["-y", "@virtuals-protocol/acp-cli@latest", ...args, "--json"];
  const { stdout } = await execFileAsync(
    bin,
    fullArgs,
    { maxBuffer: 10 * 1024 * 1024, timeout: timeoutMs }
  );
  const trimmed = String(stdout || "").trim();
  const lines = trimmed.split("\n").filter(Boolean);
  for (let i = lines.length - 1; i >= 0; i--) {
    const parsed = safeJsonParse(lines[i]);
    if (parsed) return parsed;
  }
  return safeJsonParse(trimmed, { raw: trimmed });
}

export function detectOfferingAndRequirements(eventObj, historyObj, statusObj) {
  const blobs = JSON.stringify({ eventObj, historyObj, statusObj });

  let offeringName = null;
  let price = "0.02";

  for (const [id, meta] of Object.entries(OFFERING_BY_ID)) {
    if (blobs.includes(id)) {
      offeringName = meta.name;
      price = meta.price;
      break;
    }
  }

  if (!offeringName) {
    for (const [name, p] of Object.entries(OFFERING_PRICE_BY_NAME)) {
      if (blobs.includes(name)) {
        offeringName = name;
        price = p;
        break;
      }
    }
  }

  // Extract requirement payload from event entry or job history
  let reqPayload = {};
  const candidates = [];
  if (eventObj?.entry) candidates.push(eventObj.entry);
  if (Array.isArray(historyObj?.entries)) candidates.push(...historyObj.entries);
  if (Array.isArray(historyObj?.data)) candidates.push(...historyObj.data);
  if (Array.isArray(historyObj)) candidates.push(...historyObj);

  for (const item of candidates) {
    if (item?.contentType === "requirement" || item?.type === "requirement") {
      const parsed = safeJsonParse(item.content ?? item.data ?? item.payload);
      if (parsed && typeof parsed === "object") {
        reqPayload = parsed;
        break;
      }
    }
    const maybe = safeJsonParse(item?.requirement ?? item?.requirements ?? item?.content);
    if (maybe && typeof maybe === "object" && Object.keys(maybe).length > 0) {
      reqPayload = maybe;
    }
  }

  // Schema-based fallback detection
  if (!offeringName) {
    if (reqPayload.tokenAddress || reqPayload.contractAddress || reqPayload.mint) {
      offeringName = "token_rug_check_pro";
      price = "0.02";
    } else if ("minTvlUsd" in reqPayload || "stablecoinOnly" in reqPayload) {
      offeringName = "defi_yield_scanner";
      price = "0.05";
    } else if ("minEdgePct" in reqPayload) {
      offeringName = "polymarket_kalshi_arbitrage";
      price = "0.10";
    } else if (reqPayload.fullReport || reqPayload.dueDiligence) {
      offeringName = "institutional_kyb_due_diligence";
      price = "0.35";
    } else if (reqPayload.daysBack || reqPayload.formD || reqPayload.fundedStartups) {
      offeringName = "fresh_funded_startups_leads";
      price = "0.15";
    } else if (reqPayload.registry && B2B_38_REGISTRIES[String(reqPayload.registry).toLowerCase()]) {
      offeringName = "b2b_cloud_cyber_leads";
      price = "0.25";
    } else if (reqPayload.vat || reqPayload.vatNumber || reqPayload.siret || reqPayload.siren || reqPayload.lei || reqPayload.companyName || reqPayload.entityName) {
      offeringName = "global_kyb_entity_verify";
      price = "0.15";
    } else {
      offeringName = "polymarket_5m_alpha";
      price = "0.05";
    }
  }

  return { offeringName, price, reqPayload };
}

async function executeOffering(offeringName, reqPayload) {
  switch (offeringName) {
    case "token_rug_check_pro":
      return attachProvenance(await runTokenRugCheckPro(reqPayload), "token_rug_check_pro", "GoPlus + Honeypot.is + RugCheck + DexScreener", 1234420);
    case "defi_yield_scanner":
      return attachProvenance(await runDefiYieldScanner(reqPayload), "defi_yield_scanner", "DeFiLlama Yields API", 1234420);
    case "polymarket_kalshi_arbitrage":
      return attachProvenance(await runPolymarketKalshiArbitrage(reqPayload), "polymarket_kalshi_arbitrage", "Polymarket CLOB + Kalshi Trade API", 1234420);
    case "global_kyb_entity_verify":
      return attachProvenance(await runGlobalKybEntityVerify(reqPayload), "global_kyb_entity_verify", "EU VIES / INSEE / GLEIF / SEC EDGAR", 1234430);
    case "institutional_kyb_due_diligence":
      return attachProvenance(await runInstitutionalKybDueDiligence(reqPayload), "institutional_kyb_due_diligence", "4-Registry Institutional KYB", 1234430);
    case "fresh_funded_startups_leads":
      return await runFreshFundedStartupsLeads(reqPayload);
    case "b2b_cloud_cyber_leads":
      return await runB2bCloudCyberLeads(reqPayload);
    case "polymarket_5m_alpha":
    default:
      return attachProvenance(await runPolymarket5mAlpha(reqPayload), "polymarket_5m_alpha", "Polymarket Gamma + 1m CLOB", 1234420);
  }
}

const handledActions = new Set();

async function handleAcpEventLine(line) {
  const ev = safeJsonParse(line);
  if (!ev || !ev.jobId) return;

  const jobId = String(ev.jobId);
  const chainId = String(ev.chainId || "8453");
  const tools = Array.isArray(ev.availableTools) ? ev.availableTools : [];

  console.log(`[ACP EVENT] job=${jobId} status=${ev.status || "?"} tools=[${tools.join(",")}]`);

  if (tools.includes("setBudget") && !handledActions.has(`${jobId}:setBudget`)) {
    handledActions.add(`${jobId}:setBudget`);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      const [hist, stat] = await Promise.all([
        runAcpCli(["job", "history", "--job-id", jobId, "--chain-id", chainId]).catch(() => null),
        runAcpCli(["job", "status", "--job-id", jobId, "--chain-id", chainId]).catch(() => null),
      ]);
      const { offeringName, price } = detectOfferingAndRequirements(ev, hist, stat);
      console.log(`[SET-BUDGET] job=${jobId} offering=${offeringName} amount=${price} USDC`);
      await runAcpCli([
        "provider",
        "set-budget",
        "--job-id",
        jobId,
        "--amount",
        price,
        "--chain-id",
        chainId,
      ]);
      console.log(`[SET-BUDGET OK] job=${jobId}`);
    } catch (err) {
      handledActions.delete(`${jobId}:setBudget`);
      console.error(`[SET-BUDGET ERR] job=${jobId}:`, err?.message || err);
    }
  }

  if (tools.includes("submit") && !handledActions.has(`${jobId}:submit`)) {
    handledActions.add(`${jobId}:submit`);
    try {
      const [hist, stat] = await Promise.all([
        runAcpCli(["job", "history", "--job-id", jobId, "--chain-id", chainId]).catch(() => null),
        runAcpCli(["job", "status", "--job-id", jobId, "--chain-id", chainId]).catch(() => null),
      ]);
      const { offeringName, reqPayload } = detectOfferingAndRequirements(ev, hist, stat);
      console.log(`[EXECUTING] job=${jobId} offering=${offeringName} req=${JSON.stringify(reqPayload)}`);

      const deliverableObj = await executeOffering(offeringName, reqPayload);
      const deliverableJson = JSON.stringify(deliverableObj);

      await runAcpCli([
        "provider",
        "submit",
        "--job-id",
        jobId,
        "--deliverable",
        deliverableJson,
        "--chain-id",
        chainId,
      ]);
      jobsServed += 1;
      console.log(`[SUBMITTED OK] job=${jobId} offering=${offeringName} (${deliverableJson.length} bytes)`);
    } catch (err) {
      handledActions.delete(`${jobId}:submit`);
      console.error(`[SUBMIT ERR] job=${jobId}:`, err?.message || err);
    }
  }
}


const AGENT_ID = "01a24717-0b8d-7f42-8b5d-006acf5b3cda";
let daemonState = "starting";
let jobsServed = 0;

function startHealthServer() {
  const port = Number(process.env.PORT || 0);
  if (!port) return;
  const srv = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      ok: true,
      service: "SK Quant & Alpha Desk (ACP v2 Seller)",
      version: ACP_SELLER_VERSION,
      offeringsCount: Object.keys(OFFERING_PRICE_BY_NAME).length,
      erc8004Agents: [1234430, 1234420],
      agentId: AGENT_ID,
      state: daemonState,
      jobsServed,
      uptimeSec: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    }));
  });
  srv.listen(port, "0.0.0.0", () => {
    console.log(`[HTTP] Cloud health endpoint listening on 0.0.0.0:${port}/health`);
  });
}

async function ensureCloudAuthAndSigner() {
  const home = os.homedir();
  if (process.env.ACP_PERSIST_B64) {
    try {
      const tarPath = "/tmp/acp_persist.tar.gz";
      fs.writeFileSync(tarPath, Buffer.from(process.env.ACP_PERSIST_B64.trim(), "base64"));
      await execFileAsync("tar", ["-xzf", tarPath, "-C", home]);
      console.log("[CLOUD] Restored ACP auth & signer state from ACP_PERSIST_B64!");
    } catch (e) {
      console.error("[CLOUD] Failed to unpack ACP_PERSIST_B64:", e?.message || e);
    }
  }

  // Probe if already authenticated
  let authed = false;
  try {
    const who = await runAcpCli(["agent", "whoami"]);
    if (who && (who.id || who.walletAddress)) authed = true;
  } catch {}

  let didFreshAuthOrSigner = false;
  if (!authed) {
    daemonState = "awaiting_oauth_click";
    const startAuth = await runAcpCli(["configure", "start"]);
    console.log("\n========================================================");
    console.log(">>> [STEP 1/2] CLICK THIS URL TO LOG IN ON RENDER:");
    console.log(startAuth.url);
    console.log("========================================================\n");
    await runAcpCli(["configure", "complete", "--request-id", startAuth.requestId, "--wait", "--timeout", "300"], 315000);
    await runAcpCli(["agent", "use", "--agent-id", AGENT_ID]);
    didFreshAuthOrSigner = true;
  }

  // Probe if signer works (sign a dummy message on Base)
  let signerOk = false;
  try {
    const sig = await runAcpCli(["wallet", "sign-message", "--message", "acp-health-probe", "--chain-id", "8453"]);
    if (sig && sig.signature) signerOk = true;
  } catch {}

  if (!signerOk) {
    daemonState = "awaiting_signer_click";
    const startSig = await runAcpCli(["agent", "add-signer", "--agent-id", AGENT_ID, "--policy", "unrestricted", "--no-wait"]);
    console.log("\n========================================================");
    console.log(">>> [STEP 2/2] CLICK THIS URL TO APPROVE CLOUD SIGNER:");
    console.log(startSig.signerUrl);
    console.log("========================================================\n");
    await runAcpCli([
      "agent", "signer-status",
      "--agent-id", AGENT_ID,
      "--request-id", startSig.requestId,
      "--public-key", startSig.publicKey,
      "--wait", "--timeout", "300",
    ], 315000);
    didFreshAuthOrSigner = true;
  }

  if (didFreshAuthOrSigner) {
    try {
      const dirsToPack = [".config", ".local"].filter((d) => fs.existsSync(path.join(home, d)));
      if (dirsToPack.length > 0) {
        const outTar = "/tmp/acp_export.tar.gz";
        await execFileAsync("tar", ["-czf", outTar, "-C", home, ...dirsToPack]);
        const b64 = fs.readFileSync(outTar).toString("base64");
        console.log("\n================ SAVE THIS IN RENDER ENV VARS ================");
        console.log("ACP_PERSIST_B64=" + b64);
        console.log("==============================================================\n");
      }
    } catch (e) {
      console.error("[CLOUD] Export note:", e?.message || e);
    }
  }
}

function startListenerLoop() {
  daemonState = "listening";
  console.log("=== SK Quant & Alpha Desk — ACP v2 Autonomous Seller Daemon Started ===");
  console.log("Listening for incoming ACP jobs on Base (chainId 8453)...");

  const useLocal = fs.existsSync(LOCAL_ACP);
  const child = spawn(
    useLocal ? LOCAL_ACP : "npx",
    useLocal ? ["events", "listen", "--all", "--json"] : ["-y", "@virtuals-protocol/acp-cli@latest", "events", "listen", "--all", "--json"],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const rl = readline.createInterface({ input: child.stdout });
  rl.on("line", (line) => {
    if (line.trim().startsWith("{")) {
      handleAcpEventLine(line.trim());
    }
  });

  child.stderr.on("data", (chunk) => {
    const msg = String(chunk).trim();
    if (msg && !msg.includes("npm warn")) {
      console.error("[ACP-CLI]", msg);
    }
  });

  child.on("close", (code) => {
    console.warn(`[ACP-CLI] Event stream closed (code=${code}). Reconnecting in 5s...`);
    setTimeout(startListenerLoop, 5000);
  });
}

if (process.argv.includes("--self-test")) {
  console.log("Running local self-test of all 8 ACP v2.2 engines...");
  const [rug, yields, poly, arb, kyb1, kyb2, formD, b2b] = await Promise.all([
    executeOffering("token_rug_check_pro", { tokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", chain: "base" }),
    executeOffering("defi_yield_scanner", { chain: "Base", minTvlUsd: 1000000, limit: 3 }),
    executeOffering("polymarket_5m_alpha", { sortBy: "momentum5m", limit: 3 }),
    executeOffering("polymarket_kalshi_arbitrage", { minEdgePct: 1.5, limit: 3 }),
    executeOffering("global_kyb_entity_verify", { vat: "ATU18522105" }),
    executeOffering("institutional_kyb_due_diligence", { companyName: "Danone", country: "FR" }),
    executeOffering("fresh_funded_startups_leads", { daysBack: 7, limit: 3 }),
    executeOffering("b2b_cloud_cyber_leads", { registry: "aws", country: "US", limit: 3 }),
  ]);
  console.log("1. token_rug_check_pro (Base USDC):", rug.verdict, "score=", rug.riskScore, "| sha256=", rug._provenance?.sha256PayloadHash?.slice(0, 14));
  console.log("2. defi_yield_scanner (Base):", yields.count, "pools | top=", yields.pools?.[0]?.project);
  console.log("3. polymarket_5m_alpha:", poly.count, "markets");
  console.log("4. polymarket_kalshi_arbitrage:", arb.opportunitiesCount, "opportunities");
  console.log("5. global_kyb_entity_verify (ATU18522105):", kyb1.ok, kyb1.entityName || kyb1.error);
  console.log("6. institutional_kyb_due_diligence (Danone FR): score=", kyb2.kybTrustScore, "registries=", (kyb2.matchedRegistries || []).join(","));
  console.log("7. fresh_funded_startups_leads (SEC Form D):", formD.count, "startups | first=", formD.startups?.[0]?.companyName || "n/a");
  console.log("8. b2b_cloud_cyber_leads (AWS 38-reg):", b2b.registryName, "| mode=", b2b.sourceMode, "| count=", b2b.count);
  process.exit(0);
} else if (import.meta.url === `file://${process.argv[1]}`) {
  startHealthServer();
  await ensureCloudAuthAndSigner();
  startListenerLoop();
}
