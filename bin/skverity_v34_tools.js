"use strict";
const https = require("https");

const TOOLS = [
  {
    name: "preflight_tron_evm_stablecoin_wire",
    description:
      "Pre-send stablecoin wire compliance preflight (TRON First-Class TRC-20 USDT bypassing java-tron #6523 + POST_FREEZE_INCOMING_TRAP, Ethereum L1 USDT/USDC/RLUSD/PYUSD, BNB Chain cross-chain propagation & BEP-702 CAS20, Stellar/XRPL, OFAC SDN & D1 supplier wallet continuity) -> PASS | REVIEW | FAIL.",
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Destination payout wallet (TRON T..., EVM 0x..., Stellar G..., XRPL r...)." },
        chain: { type: "string", description: "Optional chain: tron, ethereum, bsc, base, stellar, xrpl (auto-detected if omitted)." },
        token: { type: "string", description: "Token symbol (default USDT; also USDC, RLUSD, PYUSD)." },
        supplier: { type: "string", description: "Supplier/vendor name for persistent BEC wallet-swap continuity tracking." },
        amountUsd: { type: "number", description: "Planned payout amount in USD." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "detect_address_poisoning_dust",
    description:
      "Scans recent wallet history on TRON or EVM (Ethereum/BNB/Base) for zero-value transfer spoofs and <= $0.05 micro-dust vanity prefix/suffix lookalike poisoning clones.",
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury or sender wallet (T... or 0x...)." },
        intendedRecipient: { type: "string", description: "Optional intended recipient wallet to compare against lookalike clones." },
        chain: { type: "string", description: "Optional chain: tron, ethereum, bsc, base." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "audit_wallet_approvals_and_eip7702",
    description:
      "Audits EVM/TRON wallet for malicious EIP-7702 (0xef0100) EOA code delegations, Permit2 & unlimited ERC-20/TRC-20 token approvals, returning ready-to-broadcast revokeCalldataHex.",
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Wallet address to audit (0x... or T...)." },
        chain: { type: "string", description: "Optional chain: ethereum, bsc, base, tron." }
      },
      required: ["wallet"]
    }
  },
  {
    name: "scan_erc8004_x402_agent_trust",
    description:
      "Verifies a counterparty AI agent on Base Mainnet ERC-8004 registry + bidirectional /.well-known/agent-registration.json domain proof + OFAC screening -> TRUSTED | UNVERIFIED | BLOCK.",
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
    description:
      "Pulls confirmed stablecoin transfers on TRON (TRC-20 USDT), Ethereum L1, BNB Chain, or Base, strips <= $0.05 dust spam, attaches supplier names & OFAC flags, and returns JSON + audit-ready RFC-4180 CSV.",
    inputSchema: {
      type: "object",
      properties: {
        wallet: { type: "string", description: "Treasury wallet (T... or 0x...)." },
        chain: { type: "string", description: "Optional chain: tron, ethereum, bsc, base." },
        direction: { type: "string", description: "'all', 'in', or 'out'." },
        limit: { type: "integer", default: 50, minimum: 1, maximum: 100 }
      },
      required: ["wallet"]
    }
  },
  {
    name: "get_web3_billing_checkout_info",
    description:
      "Returns 100% non-custodial Web3 API key tiers ($5 Micro 60 calls, $29 Starter 500, $99 Growth 2500, $299 Scale 10000) and treasury wallets on TRON (TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P) and EVM (0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A).",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "redeem_web3_tx_for_api_key",
    description:
      "Headless zero-UI, zero-email API key purchase for autonomous AI agents: submit confirmed on-chain txHash (TRON TRC-20 USDT, Ethereum L1, BNB Chain, or Base) to instantly receive a live skv_live_... API key.",
    inputSchema: {
      type: "object",
      properties: {
        chain: { type: "string", description: "'tron', 'ethereum', 'bsc', or 'base'." },
        txHash: { type: "string", description: "Confirmed on-chain transaction hash." },
        planId: { type: "string", description: "Optional tier: micro ($5), starter ($29), growth ($99), scale ($299)." }
      },
      required: ["txHash"]
    }
  }
];

function httpsJson(urlStr, method = "GET", bodyObj = null, apiKey = "", timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : null;
    const headers = {
      "Accept": "application/json",
      "User-Agent": "skdatalabs-b2b-mcp/1.7.0"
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

async function callSkverityRoute(routePath, args, method = "GET", alwaysFree = false) {
  const apiKey = (process.env.SKVERITY_API_KEY || "").trim();
  if (alwaysFree) {
    const res = await httpsJson(`https://api.skdatalabs.com${routePath}`, method, method === "POST" ? args : null, apiKey);
    return { content: [{ type: "text", text: res.text }] };
  }
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(args || {})) {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  }
  if (!apiKey) qs.set("sample", "1");
  const fullUrl = `https://api.skdatalabs.com${routePath}?${qs.toString()}`;
  const res = await httpsJson(fullUrl, "GET", null, apiKey);
  return { content: [{ type: "text", text: res.text }] };
}

const HANDLERS = {
  preflight_tron_evm_stablecoin_wire: (args) => callSkverityRoute("/v1/kyb/wire-preflight", args),
  detect_address_poisoning_dust: (args) => callSkverityRoute("/v1/kyb/address-poisoning-guard", args),
  audit_wallet_approvals_and_eip7702: (args) => callSkverityRoute("/v1/kyb/approval-drain-audit", args),
  scan_erc8004_x402_agent_trust: (args) => callSkverityRoute("/v1/kyb/agent-scanner", args),
  reconcile_stablecoin_accounting_csv: (args) => callSkverityRoute("/v1/accounting/stablecoin-reconcile", args),
  get_web3_billing_checkout_info: () => callSkverityRoute("/v1/billing/plans", {}, "GET", true),
  redeem_web3_tx_for_api_key: (args) => callSkverityRoute("/v1/billing/verify-tx", args || {}, "POST", true)
};

module.exports = { TOOLS, HANDLERS };
