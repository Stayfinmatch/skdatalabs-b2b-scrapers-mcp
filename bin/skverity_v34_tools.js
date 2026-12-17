"use strict";
const https = require("https");

const TOOLS = [
  {
    name: "preview_polymarket_kalshi_arbitrage",
    title: "Polymarket vs. Kalshi Cross-Venue Arbitrage Scanner (Fee-Adjusted Net Edge)",
    description:
      "Scan live cross-venue prediction market arbitrage spreads between Polymarket and Kalshi with strict entity + strike + 36h expiry matching, fee-adjusted net edge, and direct venue links. Live browser terminal (3 free scans/day): https://skdatalabs.com/arbitrage",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional market topic filter (e.g. 'bitcoin', 'fed', 'rates', 'ethereum')." }
      }
    }
  },
  {
    name: "preview_polymarket_orderbook_slippage",
    title: "Polymarket CLOB L2 Depth & $500 / $2,500 VWAP Slippage Calculator",
    description:
      "Inspect live Polymarket CLOB L2 bid/ask wall imbalance, spread in bps, and exact $500 and $2,500 order VWAP slippage before sizing a trade.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Market keyword or slug (e.g. 'bitcoin', 'fed', 'recession')." }
      }
    }
  },
  {
    name: "preview_polymarket_alpha_movers",
    title: "Polymarket Live 5m / 15m / 1h Whale Alpha & Momentum Movers",
    description:
      "Track active Polymarket contracts experiencing sudden 5m/15m/1h probability repricing and whale volume turnover spikes.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional topic keyword filter." },
        sortBy: { type: "string", enum: ["momentum5m", "momentum15m", "momentum24h", "volumeSpike", "volume24h"] }
      }
    }
  },
  {
    name: "scan_hyperliquid_hip3_arbitrage",
    title: "Hyperliquid HIP-3 Equities & Builder Perps Spread + Funding APR Scanner",
    description:
      "Scan Hyperliquid HIP-3 builder-deployed equities, commodities & pre-IPO perps (NVDA, TSLA, GOLD, SPACEX) for cross-builder mark spreads (bps) and annualized funding APR.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional ticker filter (e.g. 'NVDA', 'TSLA', 'GOLD')." },
        minSpreadBps: { type: "number", description: "Minimum spread in bps (default 0)." },
        limit: { type: "number", description: "Max rows to return (1-25, default 10)." }
      }
    }
  },
  {
    name: "check_token_rug_risk",
    title: "7-Chain Token RugCheck, Honeypot & Liquidity Audit (Solana + 6 EVM)",
    description:
      "Audit any ERC-20 token (Base, Ethereum, Arbitrum, Optimism, Polygon, BSC) or Solana SPL mint for honeypot risk, buy/sell taxes, mint/freeze authority, and DEX liquidity.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        address: { type: "string", description: "Token contract address (0x... for EVM or Base58 mint for Solana)." },
        chain: { type: "string", enum: ["base", "ethereum", "arbitrum", "optimism", "polygon", "bsc", "solana"] }
      },
      required: ["address"]
    }
  },
  {
    name: "run_agent_payment_firewall",
    title: "1-Call 9-Chain Agent & Supplier Pre-Payment Firewall (ALLOW / HOLD / BLOCK)",
    description:
      "Composite pre-payment firewall across TRON (TRC-20 USDT), Solana (SPL USDC/USDT ATA & Token-2022 PYUSD), Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet, Avalanche, Stellar & XRPL: verifies ERC-8004 identity, live contract/ATA freeze, Omnichain USDt0 isBlocked, 26,342+ OFAC SDN/CSL records, vanity poisoning, and D1 supplier continuity.",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Recipient wallet address (TRON T..., Solana Base58, EVM 0x..., Stellar G..., XRPL r...)." },
        supplier: { type: "string", description: "Optional supplier/vendor name for D1 baseline continuity." },
        chain: { type: "string", description: "Target chain ('tron', 'solana', 'ethereum', 'bsc', 'base', 'arbitrum', 'polygon', 'optimism', 'avalanche', 'stellar', 'xrpl')." },
        chains: { type: "string", description: "Optional EVM multi-chain sweep (e.g. 'all_evm')." },
        token: { type: "string", description: "Stablecoin symbol ('USDT', 'USDT0', 'USDC', 'PYUSD', 'RLUSD', 'USD1')." },
        amountUsd: { type: "number", description: "Optional USD payout amount." },
        senderWallet: { type: "string", description: "Optional sending treasury wallet for vanity poisoning comparison." },
        agentId: { type: "string", description: "Optional Base ERC-8004 Agent ID." },
        domain: { type: "string", description: "Optional counterparty domain." },
        strictContinuity: { type: "boolean", description: "Escalate unapproved wallet changes to BLOCK_PAYMENT." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "preflight_tron_evm_stablecoin_wire",
    title: "9-Chain USDT / USDC Freeze & Wire-Preflight (TRON, Solana & 7 EVM)",
    description:
      "Pre-send stablecoin freeze & sanctions preflight across TRON (TRC-20 USDT), Solana (SPL USDC/USDT & Token-2022 PYUSD), Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet & Avalanche -> PASS | REVIEW | FAIL. Live terminal (3 free checks/day): https://skdatalabs.com/usdt-firewall",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Destination payout wallet (TRON T..., Solana Base58, EVM 0x...)." },
        chain: { type: "string", description: "Target chain: tron, solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche." },
        chains: { type: "string", description: "Optional EVM multi-chain sweep ('all_evm')." },
        token: { type: "string", description: "Token symbol ('USDT', 'USDT0', 'USDC', 'PYUSD', 'RLUSD', 'USD1')." },
        supplier: { type: "string", description: "Optional counterparty label for D1 continuity check." },
        amountUsd: { type: "number", description: "Optional planned payout amount in USD." },
        strictContinuity: { type: "boolean", description: "Escalate continuity warnings to FAIL." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "register_supplier_wallet_baseline",
    title: "Lock Approved Supplier Wallet & IBAN Baseline in Cloudflare D1 ($0 Quota)",
    description:
      "Locks an approved supplier baseline wallet (9 chains) and/or ISO-13616 IBAN in Cloudflare D1 continuity memory so future bank/wallet swaps trigger HOLD / BLOCK.",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        supplierName: { type: "string", description: "Canonical supplier legal name." },
        wallet: { type: "string", description: "Optional approved supplier payout wallet." },
        chain: { type: "string", description: "Optional wallet chain." },
        iban: { type: "string", description: "Optional approved supplier bank IBAN (e.g. 'DE89370400440532013000')." },
        country: { type: "string", description: "Optional 2-letter ISO supplier country code." },
        webhookUrl: { type: "string", description: "Optional HTTPS webhook URL for swap alerts." }
      },
      required: ["supplierName"]
    }
  },
  {
    name: "list_supplier_continuity_history",
    title: "List Locked Supplier Baselines & Wallet/IBAN Swap Alerts",
    description:
      "Retrieves locked supplier payout baselines (wallets & IBANs) and historical account-change audit events from Cloudflare D1.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        supplier: { type: "string", description: "Optional supplier name filter." }
      }
    }
  },
  {
    name: "export_treasury_evidence_csv",
    title: "Export Pre-Payment Compliance Evidence Journal (CSV or JSON)",
    description:
      "Exports immutable pre-payment compliance receipts (evidenceReceiptId, counterparty, verdict, OFAC version, SHA-256 provenance) in RFC-4180 CSV or JSON.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        format: { type: "string", enum: ["csv", "json"] },
        limit: { type: "integer", description: "Max receipts (1-500, default 50)." }
      }
    }
  },
  {
    name: "screen_sanctions_fast",
    title: "Sub-Second OFAC SDN & CSL Entity + Crypto Wallet Screening",
    description:
      "Screens any company name, individual, TRON T..., Solana Base58, or EVM 0x... wallet against 26,342+ US Treasury OFAC SDN & CSL entries.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional legal entity or individual name." },
        wallet: { type: "string", description: "Optional crypto wallet address." },
        country: { type: "string", description: "Optional 2-letter ISO country code." }
      }
    }
  },
  {
    name: "detect_address_poisoning_dust",
    title: "9-Chain Vanity Address-Poisoning & Zero-Value Dust Guard",
    description:
      "Scans recent wallet history across TRON, Solana, or 7 EVM chains to detect zero-value transfer spoofs and micro-dust prefix/suffix lookalike addresses.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury or sender wallet (T..., Solana Base58, or 0x...)." },
        candidateRecipient: { type: "string", description: "Optional pasted recipient wallet to compare." },
        chain: { type: "string", description: "Optional chain override." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "audit_wallet_approvals_and_eip7702",
    title: "7-Chain EVM & TRON Wallet Allowance, Permit2 & EIP-7702 Audit",
    description:
      "Audits a 7-chain EVM or TRON wallet for unexpected EIP-7702 delegations, Permit2 grants, and unlimited token allowances.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Wallet address to audit (0x... or T...)." },
        chain: { type: "string", description: "Optional chain." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "scan_erc8004_x402_agent_trust",
    title: "ERC-8004 On-Chain Agent Identity & Domain Registration Verifier",
    description:
      "Verifies a counterparty AI agent on Base Mainnet ERC-8004 registry + /.well-known/agent-registration.json domain proof + OFAC screening.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        agentId: { type: "string", description: "ERC-8004 token ID on Base." },
        domain: { type: "string", description: "Agent service domain." },
        wallet: { type: "string", description: "Optional 0x agent payout wallet." }
      }
    }
  },
  {
    name: "reconcile_stablecoin_accounting_csv",
    title: "9-Chain Stablecoin Payout Accounting & Audit CSV Reconciliation",
    description:
      "Reconciles confirmed stablecoin transfers across TRON, Solana, and 7 EVM chains: filters dust spam, attaches supplier names & OFAC flags, and outputs JSON + CSV.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury wallet." },
        chain: { type: "string", description: "Optional chain." },
        direction: { type: "string", description: "'all', 'in', or 'out'." },
        limit: { type: "integer", default: 50, minimum: 1, maximum: 100 }
      },
      required: ["wallet"]
    }
  },
  {
    name: "get_web3_billing_checkout_info",
    title: "Get SK Data Labs Whop, API.market & x402 Plan Options",
    description:
      "Returns active subscription plans (Whop Starter $29/mo, B2B Vault $49/mo, Pro $79/mo) and x402 / Web3 direct billing options.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "redeem_web3_tx_for_api_key",
    title: "Verify Confirmed On-Chain Receipt Hash for API Key (TRON + 7 EVM)",
    description:
      "Verifies an already-confirmed on-chain payment transaction hash to issue a corresponding skv_live_... API key.",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        chain: { type: "string", description: "'tron', 'ethereum', 'bsc', 'base', 'arbitrum', 'polygon', 'optimism', or 'avalanche'." },
        txHash: { type: "string", description: "Confirmed on-chain transaction hash." },
        planId: { type: "string", description: "Optional tier: micro, starter, growth, scale." }
      },
      required: ["txHash"]
    }
  }
];

function resolveConfiguredApiKey() {
  return (
    process.env.SKDATALABS_API_KEY ||
    process.env.SKVERITY_API_KEY ||
    process.env.WHOP_LICENSE_KEY ||
    ""
  ).trim();
}

function httpsJson(urlStr, method = "GET", bodyObj = null, apiKey = "", timeoutMs = 28000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : null;
    const headers = {
      "Accept": "application/json, text/csv",
      "User-Agent": "skdatalabs-b2b-mcp/2.0.0"
    };
    if (payload) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = payload.length;
    }
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
      headers["X-API-Key"] = apiKey;
    }
    const req = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method, headers, timeout: timeoutMs },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString("utf8") }));
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Request timed out")));
    if (payload) req.write(payload);
    req.end();
  });
}

async function callRemoteMcpOrRest(mcpToolName, routePath, args, method = "GET", alwaysDirect = false) {
  const apiKey = resolveConfiguredApiKey();
  if (alwaysDirect || apiKey) {
    if (method === "POST") {
      const res = await httpsJson(`https://api.skdatalabs.com${routePath}`, "POST", args || {}, apiKey);
      return { content: [{ type: "text", text: res.text }] };
    }
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(args || {})) {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    }
    if (!apiKey && !alwaysDirect) qs.set("sample", "1");
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    const res = await httpsJson(`https://api.skdatalabs.com${routePath}${suffix}`, "GET", null, apiKey);
    return { content: [{ type: "text", text: res.text }] };
  }

  if (mcpToolName) {
    try {
      const rpc = await httpsJson(
        "https://api.skdatalabs.com/mcp",
        "POST",
        { jsonrpc: "2.0", id: Date.now(), method: "tools/call", params: { name: mcpToolName, arguments: args || {} } },
        ""
      );
      const parsed = JSON.parse(rpc.text);
      if (parsed && parsed.result && !parsed.result.isError) return parsed.result;
    } catch (_) {}
  }

  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(args || {})) {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  }
  qs.set("sample", "1");
  const res = await httpsJson(`https://api.skdatalabs.com${routePath}?${qs.toString()}`, "GET", null, "");
  return { content: [{ type: "text", text: res.text }] };
}

const HANDLERS = {
  preview_polymarket_kalshi_arbitrage: (args) => callRemoteMcpOrRest("preview_polymarket_kalshi_arbitrage", "/v1/arbitrage/polymarket-kalshi", args),
  preview_polymarket_orderbook_slippage: (args) => callRemoteMcpOrRest("preview_polymarket_orderbook_slippage", "/v1/polymarket/orderbook-slippage", args),
  preview_polymarket_alpha_movers: (args) => callRemoteMcpOrRest("preview_polymarket_alpha_movers", "/v1/polymarket/alpha-movers", args),
  scan_hyperliquid_hip3_arbitrage: (args) => callRemoteMcpOrRest("scan_hyperliquid_hip3_arbitrage", "/v1/arbitrage/hyperliquid-hip3", args),
  check_token_rug_risk: (args) => callRemoteMcpOrRest("check_token_rug_risk", "/v1/crypto/token-rugcheck", args),
  run_agent_payment_firewall: (args) => callRemoteMcpOrRest("run_agent_payment_firewall", "/v1/kyb/payment-firewall", args),
  preflight_tron_evm_stablecoin_wire: (args) => callRemoteMcpOrRest("preflight_tron_evm_stablecoin_wire", "/v1/kyb/wire-preflight", args),
  register_supplier_wallet_baseline: (args) => callRemoteMcpOrRest("", "/v1/suppliers/register", args, "POST", true),
  list_supplier_continuity_history: (args) => callRemoteMcpOrRest("", "/v1/suppliers/history", args, "GET", true),
  export_treasury_evidence_csv: (args) => callRemoteMcpOrRest("", "/v1/treasury/evidence", args, "GET", true),
  screen_sanctions_fast: (args) => callRemoteMcpOrRest("screen_sanctions_fast", "/v1/kyb/sanctions-check", args),
  detect_address_poisoning_dust: (args) => callRemoteMcpOrRest("detect_address_poisoning_dust", "/v1/kyb/address-poisoning-guard", args),
  audit_wallet_approvals_and_eip7702: (args) => callRemoteMcpOrRest("audit_wallet_approvals_and_eip7702", "/v1/kyb/approval-drain-audit", args),
  scan_erc8004_x402_agent_trust: (args) => callRemoteMcpOrRest("scan_erc8004_x402_agent_trust", "/v1/kyb/agent-scanner", args),
  reconcile_stablecoin_accounting_csv: (args) => callRemoteMcpOrRest("reconcile_stablecoin_accounting_csv", "/v1/accounting/stablecoin-reconcile", args),
  get_web3_billing_checkout_info: () => callRemoteMcpOrRest("get_web3_billing_checkout_info", "/v1/billing/plans", {}, "GET", true),
  redeem_web3_tx_for_api_key: (args) => callRemoteMcpOrRest("redeem_web3_tx_for_api_key", "/v1/billing/verify-tx", args || {}, "POST", true)
};

const __EXISTING_IN_SERVER = new Set(["search_fda_510k_medtech_importers", "search_us_commercial_building_permits"]);
const DEDUP_TOOLS = TOOLS.filter((t) => !__EXISTING_IN_SERVER.has(t.name));
module.exports = { TOOLS: DEDUP_TOOLS, HANDLERS };
