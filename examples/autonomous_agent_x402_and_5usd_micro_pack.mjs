#!/usr/bin/env node
/**
 * SK Data Labs — Minimal Autonomous Agent Example:
 *   Path A: Single-call x402 v2 Auto-Pay ($0.05-$0.10 Base EIP-3009 or Solana USDC via @x402/fetch)
 *   Path B: Self-Provision $5 Agent Micro-Pack (150 full unmasked calls · saves 80%) in 2 seconds!
 *
 * Docs & Funnel Manifest: https://api.skdatalabs.com/.well-known/agent-funnel.json
 */

const API_BASE = "https://api.skdatalabs.com";

// 1. Zero-Key Dynamic Schema & Masked Preview ($0.00)
async function previewMaskedLeads() {
  const res = await fetch(`${API_BASE}/v1/datasets/fmcsa-brokers?sample=1&state=TX`);
  const data = await res.json();
  console.log("[Step 1] Free Masked Preview:", data.rows.slice(0, 2), "
Recommended Upgrade:", data.recommendedUpgrade);
}

// 2. Inspect Spec-Compliant x402 v2 Challenge (`resource`, `maxTimeoutSeconds: 300`, Base EIP-3009 `extra`)
async function inspectX402Challenge() {
  const res = await fetch(`${API_BASE}/v1/datasets/sec-form-d?minAmountUsd=1000000`);
  console.log("[Step 2] HTTP Status:", res.status, "| PAYMENT-REQUIRED header bytes:", (res.headers.get("PAYMENT-REQUIRED") || "").length);
  const body = await res.json();
  console.log("  Top-level resource:", body.resource);
  console.log("  Base EIP-3009 requirement:", body.accepts[0]);
}

// 3. Autonomous $5 Micro-Pack Self-Provisioning (after sending $5 USDC/USDT on Base/ETH/BNB/Arbitrum, Solana, or TRON)
async function redeem5UsdMicroPack(txHashOrSolanaSignature) {
  const res = await fetch(`${API_BASE}/v1/billing/verify-tx`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ txHash: txHashOrSolanaSignature, planId: "micro_150" }),
  });
  const out = await res.json();
  console.log("[Step 3] Instant $5 Micro-Pack Key Response:", out);
  return out.apiKey;
}

await previewMaskedLeads();
await inspectX402Challenge();
if (process.env.AGENT_PAYMENT_TX) {
  await redeem5UsdMicroPack(process.env.AGENT_PAYMENT_TX);
}
