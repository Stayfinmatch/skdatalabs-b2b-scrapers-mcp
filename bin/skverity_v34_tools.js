"use strict";
const https = require("https");

const TOOLS = [
  {
    name: "run_agent_payment_firewall",
    title: "1-Call 9-Chain Agent & Supplier Pre-Payment Firewall (ALLOW / HOLD / BLOCK)",
    description:
      "Composite v3.9.0 pre-payment firewall across TRON (TRC-20 USDT), Solana (SPL USDC/USDT ATA & Token-2022 PYUSD), Ethereum L1, Base, BNB Chain, Arbitrum, Polygon, OP Mainnet, Avalanche (Circle Native USDC, Omnichain USDt0 via isBlocked 0xfbac3951 & deprecated USDC.e/legacy-USDT guard), Stellar & XRPL: verifies ERC-8004/domain identity, live contract/ATA freeze & Pending Tether MultiSig, 26,342+ OFAC SDN/CSL records, sender vanity poisoning, and D1 supplier continuity -> ALLOW_PAYMENT | HOLD_FOR_HUMAN_REVIEW | BLOCK_PAYMENT.",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Recipient wallet address (TRON T..., Solana Base58 wallet or ATA, EVM 0x..., Stellar G..., XRPL r...)." },
        supplier: { type: "string", description: "Optional supplier/vendor name for D1 baseline wallet-swap continuity." },
        chain: { type: "string", description: "Target chain ('tron', 'solana', 'ethereum', 'bsc', 'base', 'arbitrum', 'polygon', 'optimism', 'avalanche', 'stellar', 'xrpl'). Always specify for 0x... wallets." },
        chains: { type: "string", description: "Optional comma-separated EVM multi-chain sweep (e.g. 'arbitrum,polygon,optimism,avalanche' or 'all_evm')." },
        token: { type: "string", description: "Stablecoin symbol ('USDT', 'USDT0', 'USDC', 'PYUSD', 'RLUSD', 'USD1', 'U', 'USDC.e'), EVM contract, or Solana Mint." },
        amountUsd: { type: "number", description: "Optional USD payout amount." },
        senderWallet: { type: "string", description: "Optional sending treasury wallet to check for vanity lookalike clones." },
        agentId: { type: "string", description: "Optional Base ERC-8004 Agent ID when paying an AI agent." },
        domain: { type: "string", description: "Optional agent or counterparty service domain." },
        strictContinuity: { type: "boolean", description: "Escalate unapproved supplier wallet changes to BLOCK_PAYMENT." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "preflight_tron_evm_stablecoin_wire",
    title: "9-Chain Stablecoin Freeze & Continuity Wire-Preflight: TRON, Solana & 7 EVM (v3.9.0)",
    description:
      "Pre-send stablecoin wire compliance preflight across TRON (TRC-20 USDT), Solana (SPL USDC/USDT ATA freeze + Token-2022 PYUSD PermanentDelegate), Arbitrum/Polygon/OP Mainnet (Native USDC + Omnichain USDt0 via isBlocked 0xfbac3951 + deprecated USDC.e/legacy-USDT guard), Avalanche, Ethereum L1, BNB Smart Chain, Base, Stellar & XRPL. Reports transferCapabilities, Pending MultiSig, 7-chain all_evm sweeps, checksCoverage, 26,342+ OFAC/CSL & D1 supplier continuity -> PASS | REVIEW | FAIL.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Destination payout wallet (TRON T..., Solana Base58 wallet or ATA, EVM 0x..., Stellar G..., XRPL r...)." },
        chain: { type: "string", description: "Target chain: tron, solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche, stellar, xrpl." },
        chains: { type: "string", description: "Optional EVM multi-chain sweep ('all_evm' or comma-separated EVM chains)." },
        token: { type: "string", description: "Token symbol ('USDT', 'USDT0', 'USDC', 'PYUSD', 'RLUSD', 'USD1', 'U', 'USDC.e'), EVM contract, or Solana Mint." },
        supplier: { type: "string", description: "Optional supplier/vendor name for D1 wallet-swap continuity check." },
        amountUsd: { type: "number", description: "Optional planned payout amount in USD." },
        strictContinuity: { type: "boolean", description: "Escalate cross-chain or continuity warnings to FAIL." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "register_supplier_wallet_baseline",
    title: "Lock Approved Supplier Wallet & IBAN Baseline in Cloudflare D1 ($0 Quota)",
    description:
      "Registers or locks an approved supplier baseline wallet (TRON, Solana, or any of 7 EVM networks) and/or ISO-13616 IBAN in SKVerity Cloudflare D1 continuity memory so any future silent vendor account swap triggers HOLD_FOR_HUMAN_REVIEW / BLOCK_PAYMENT. Requires SKVERITY_API_KEY (consumes 0 credits).",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        supplierName: { type: "string", description: "Canonical supplier legal or vendor display name." },
        wallet: { type: "string", description: "Optional approved supplier payout wallet (T..., Solana Base58, or 0x...)." },
        chain: { type: "string", description: "Optional wallet chain ('tron', 'solana', 'ethereum', 'bsc', 'base', 'arbitrum', 'polygon', 'optimism', 'avalanche')." },
        iban: { type: "string", description: "Optional approved supplier bank IBAN (e.g. 'DE89370400440532013000')." },
        country: { type: "string", description: "Optional 2-letter ISO supplier domicile country code." },
        webhookUrl: { type: "string", description: "Optional HTTPS webhook URL for 24/7 freeze/swap alerts." }
      },
      required: ["supplierName"]
    }
  },
  {
    name: "list_supplier_continuity_history",
    title: "List Locked Supplier Baselines & Wallet/IBAN Swap Alerts",
    description:
      "Retrieves locked supplier payout baselines (wallets & IBANs) and historical account-change audit events from SKVerity Cloudflare D1. Requires SKVERITY_API_KEY (consumes 0 credits).",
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
    title: "Export Pre-Payment Compliance Evidence Journal (RFC-4180 CSV or JSON)",
    description:
      "Exports immutable pre-payment compliance receipts (evidenceReceiptId, supplier, recipient wallet/IBAN, verdict, OFAC source version, SHA-256 provenance) in RFC-4180 CSV or JSON for CPA, CFO, and SOC2/ISO-27001 audits.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        format: { type: "string", enum: ["csv", "json"], description: "Output format ('csv' or 'json', default 'json')." },
        limit: { type: "integer", description: "Max receipts to export (1-500, default 50)." }
      }
    }
  },
  {
    name: "screen_sanctions_fast",
    title: "Sub-Second OFAC SDN & Trade.gov CSL Entity + Crypto Wallet Screening",
    description:
      "Fast screening of any company name, individual, TRON T..., Solana Base58, or EVM 0x... wallet against 26,342+ US Treasury OFAC SDN & US Consolidated Screening List (CSL) entries with source freshness metadata & SHA-256 provenance.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional legal entity or individual name to screen." },
        wallet: { type: "string", description: "Optional TRON (T...), Solana (Base58), or EVM (0x...) crypto address to screen." },
        country: { type: "string", description: "Optional 2-letter ISO country code." }
      }
    }
  },
  {
    name: "detect_address_poisoning_dust",
    title: "TRON, Solana & 7-Chain EVM Vanity Address-Poisoning & Dust Guard",
    description:
      "Read-only scan of recent wallet history across TRON, Solana (ATA transfers), or 7 EVM chains (Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet, Avalanche) to detect zero-value transfer spoofs and <= $0.05 micro-dust prefix/suffix lookalike addresses.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury or sender wallet (T..., Solana Base58, or 0x...)." },
        candidateRecipient: { type: "string", description: "Optional candidate recipient wallet to compare against lookalike clones." },
        chain: { type: "string", description: "Optional chain: tron, solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "audit_wallet_approvals_and_eip7702",
    title: "7-Chain EVM & TRON Wallet Allowance, Permit2 & EIP-7702 Delegation Audit",
    description:
      "Read-only audit of a 7-chain EVM (Ethereum, Base, BNB, Arbitrum, Polygon, OP Mainnet, Avalanche) or TRON wallet for unexpected EIP-7702 (0xef0100) EOA code delegations, Permit2 grants, and unlimited ERC-20/TRC-20 token allowances.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Wallet address to audit (0x... or T...)." },
        chain: { type: "string", description: "Optional chain: ethereum, bsc, base, arbitrum, polygon, optimism, avalanche, tron." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "scan_erc8004_x402_agent_trust",
    title: "ERC-8004 On-Chain Agent Identity & Domain Registration Verifier",
    description:
      "Verifies a counterparty AI agent on Base Mainnet ERC-8004 registry + bidirectional /.well-known/agent-registration.json domain proof + OFAC screening -> TRUSTED | UNVERIFIED | BLOCK.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        agentId: { type: "string", description: "ERC-8004 token ID on Base (e.g. '1234430')." },
        domain: { type: "string", description: "Agent service domain (e.g. 'https://api.skdatalabs.com')." },
        wallet: { type: "string", description: "Optional 0x agent payout wallet." }
      }
    }
  },
  {
    name: "reconcile_stablecoin_accounting_csv",
    title: "9-Chain Stablecoin Payout Accounting & Audit CSV Reconciliation (TRON, Solana & 7 EVM)",
    description:
      "Read-only reconciliation of confirmed stablecoin transfers across TRON (TRC-20 USDT), Solana (SPL USDC/USDT & Token-2022 PYUSD), Ethereum L1, Base, BNB Chain, Arbitrum, Polygon, OP Mainnet, or Avalanche: filters <= $0.05 dust spam, attaches supplier names & OFAC flags, and returns JSON + RFC-4180 CSV.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury wallet (T..., Solana Base58, or 0x...)." },
        chain: { type: "string", description: "Optional chain: tron, solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche." },
        direction: { type: "string", description: "'all', 'in', or 'out'." },
        limit: { type: "integer", default: 50, minimum: 1, maximum: 100 }
      },
      required: ["wallet"]
    }
  },
  {
    name: "get_web3_billing_checkout_info",
    title: "Get SKVerity API Key Plans & Supported Web2/Web3 Billing Options",
    description:
      "Returns SKVerity API key plan tiers (Free 50 calls, Micro $5/60, Starter $29/500, Growth $99/2500, Scale $299/10000) across TRON and all 7 EVM chains.",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "redeem_web3_tx_for_api_key",
    title: "Verify Confirmed On-Chain Receipt Hash for SKVerity API Key (TRON + 7 EVM)",
    description:
      "Verifies an already-confirmed on-chain payment transaction hash (TRON, Ethereum, Base, BNB Chain, Arbitrum, Polygon, OP Mainnet, or Avalanche) submitted by an authorized user to issue the corresponding skv_live_... API key.",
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

function httpsJson(urlStr, method = "GET", bodyObj = null, apiKey = "", timeoutMs = 28000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : null;
    const headers = {
      "Accept": "application/json, text/csv",
      "User-Agent": "skdatalabs-b2b-mcp/1.9.0"
    };
    if (payload) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = payload.length;
    }
    if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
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
  const apiKey = (process.env.SKVERITY_API_KEY || "").trim();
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

module.exports = { TOOLS, HANDLERS };
