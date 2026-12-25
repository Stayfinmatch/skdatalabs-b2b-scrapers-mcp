# `skdatalabs-b2b-mcp` (v2.6.0) — 46 Official B2B Registries & 9-Chain KYB Firewall MCP

[![SK Data Labs — 46 Official B2B Registries, SEC Form D & FMCSA MCP](https://mcprush.com/badge/sk-data-labs-official-b2b-lead-registries-mcp/card.svg)](https://mcprush.com/to/sk-data-labs-official-b2b-lead-registries-mcp?ref=badge)

[![npm version](https://img.shields.io/npm/v/skdatalabs-b2b-mcp?color=0ea5e9&label=npm)](https://www.npmjs.com/package/skdatalabs-b2b-mcp)
[![npm downloads](https://img.shields.io/npm/dt/skdatalabs-b2b-mcp?color=10b981&label=downloads)](https://www.npmjs.com/package/skdatalabs-b2b-mcp)
[![Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.Stayfinmatch/skdatalabs-b2b-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Stayfinmatch/skdatalabs-b2b-mcp)
[![Hugging Face Datasets](https://img.shields.io/badge/Hugging_Face-50_Public_Datasets-f59e0b)](https://huggingface.co/SkDataLabs)
[![Base ERC-8004 #1234430](https://img.shields.io/badge/Base_ERC--8004-%231234430-8b5cf6)](https://8004scan.io/agents/base/1234430)

Official **zero-dependency**, **single-origin** Model Context Protocol (`MCP`) server and Agent Plugin (`v2.6.0`) for **SK Data Labs** (`io.github.Stayfinmatch/skdatalabs-b2b-mcp` in the Official MCP Registry):

- **B2B Regulatory Registries (`https://b2b.skdatalabs.com/mcp` / `--b2b`)**: 46 primary government & statutory B2B directories (`SEC EDGAR Form D`, `USDOT FMCSA` freight brokers, `CMS NPPES NPI` 7M+ clinicians, `FDA 510(k)`, `USAspending.gov`, `UK SRA/FCA/ARB/BACP`, `DE Steuerberater`, `FR RGE/Experts-Comptables`, `NL NOvA`, `CH Doktor.ch`, and accredited cloud partner directories).
- **Supplier KYB & Stablecoin Freeze Firewall (`https://kyb.skdatalabs.com/mcp` / `--kyb`)**: Read-only 9-chain `USDT`/`USDC` contract blacklist/freeze preflight (`Ethereum`, `TRON`, `Solana SPL & Token-2022`, `Base`, `Arbitrum`, `Polygon`, `Optimism`, `Avalanche`, `Celo`), `OFAC SDN / EU / UK / UN` sanctions screening, and deterministic `ISO-13616 IBAN MOD-97` + `EU VIES VAT` + `GLEIF LEI` verification.
- **Combined Gateway (`https://api.skdatalabs.com/mcp`)**: Unified Streamable-HTTP MCP endpoint.

> **Supply-Chain & Security Guarantee:** `0` external npm dependencies. `0` private keys requested, accepted, or stored. Outbound requests in `bin/skdatalabs-b2b-mcp.mjs` are strictly pinned to `ALLOWED_SKDL_HOSTS` (`*.skdatalabs.com`).

## Quick Connect (`Grok Build`, `Cursor`, `Cline`, `Claude Code`, `Codex`)

**xAI Grok Build CLI (`grok`):**
```bash
grok mcp add --transport http skdatalabs-b2b https://b2b.skdatalabs.com/mcp
grok mcp add --transport http skverity-kyb https://kyb.skdatalabs.com/mcp
grok plugin install skdatalabs-b2b --trust
```

**Claude Code CLI (Remote HTTP or Pinned Local Stdio `v2.6.0`):**
```bash
claude mcp add --transport http skdatalabs-b2b https://b2b.skdatalabs.com/mcp
claude mcp add --transport http skverity-kyb https://kyb.skdatalabs.com/mcp
claude mcp add skdatalabs-stdio -- npx skdatalabs-b2b-mcp@2.6.0 --b2b
```

**Optional Local API Key Configuration (`~/.skdatalabs/credentials.json`, mode `0600`):**
```bash
npx skdatalabs-b2b-mcp@2.6.0 set-key skv_live_YOUR_KEY
```

**Grok Bot / Cursor One-Click Deeplink & `config.toml`:**
- **B2B Registries Streamable-HTTP MCP:** `https://b2b.skdatalabs.com/mcp`
- **SKVerity KYB Streamable-HTTP MCP:** `https://kyb.skdatalabs.com/mcp`
- **Cursor / Grok Build Window Deeplink:** `cursor://anysphere.cursor-deeplink/mcp/install?name=skdatalabs-b2b&config=eyJ1cmwiOiJodHRwczovL2IyYi5za2RhdGFsYWJzLmNvbS9tY3AifQ%3D%3D`

```toml
[mcp_servers.skdatalabs_b2b]
url = "https://b2b.skdatalabs.com/mcp"

[mcp_servers.skverity_kyb]
url = "https://kyb.skdatalabs.com/mcp"
```

## Run Zero-Dependency Unit Test Suite (`6/6` Node TAP Tests)

```bash
(rm -rf /tmp/skdl-b2b-verify && git clone -q https://github.com/Stayfinmatch/skdatalabs-b2b-scrapers-mcp.git /tmp/skdl-b2b-verify && cd /tmp/skdl-b2b-verify && npm test && rm -rf /tmp/skdl-b2b-verify)
```

Query the public 46-registry catalog & deterministic `$0.00` schema fixtures (`?sample=1`):

```bash
curl -fsSL -w "\n" "https://b2b.skdatalabs.com/v1/b2b/registries"
curl -fsSL -w "\n" "https://b2b.skdatalabs.com/v1/datasets/fmcsa-brokers?sample=1"
curl -fsSL -w "\n" "https://kyb.skdatalabs.com/v1/kyb/sanctions-check?sample=1"
```

## Documentation & Specifications

- **B2B Registries API Reference**: [https://b2b.skdatalabs.com/docs](https://b2b.skdatalabs.com/docs)
- **SKVerity KYB & Sanctions API Reference**: [https://kyb.skdatalabs.com/docs](https://kyb.skdatalabs.com/docs)
- **Cline One-Click Install Guide**: `llms-install.md`
- **50 Public Dataset Mirrors**: [https://huggingface.co/SkDataLabs](https://huggingface.co/SkDataLabs)
- **Security Policy**: `SECURITY.md`
- **License**: MIT (`LICENSE`)
