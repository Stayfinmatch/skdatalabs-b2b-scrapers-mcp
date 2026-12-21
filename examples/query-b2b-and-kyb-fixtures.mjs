#!/usr/bin/env node
// Zero-dependency Node.js 18+ example: query the 46-registry catalog & deterministic `?sample=1` fixtures ($0.00, 0 keys)
const endpoints = [
  "https://b2b.skdatalabs.com/v1/b2b/registries",
  "https://b2b.skdatalabs.com/v1/datasets/fmcsa-brokers?sample=1",
  "https://kyb.skdatalabs.com/v1/kyb/sanctions-check?sample=1",
];

for (const url of endpoints) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  const data = await res.json();
  console.log(`[HTTP ${res.status}] ${url} -> keys:`, Object.keys(data).join(", "));
}
