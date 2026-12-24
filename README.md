# `skdatalabs-b2b-mcp` (v2.6.0) — 46 Official B2B Registries & 9-Chain KYB Firewall MCP

[![npm version](https://img.shields.io/npm/v/skdatalabs-b2b-mcp?color=0ea5e9&label=npm)](https://www.npmjs.com/package/skdatalabs-b2b-mcp)
[![npm downloads](https://img.shields.io/npm/dt/skdatalabs-b2b-mcp?color=10b981&label=downloads)](https://www.npmjs.com/package/skdatalabs-b2b-mcp)
[![Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.Stayfinmatch/skdatalabs-b2b-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Stayfinmatch/skdatalabs-b2b-mcp)
[![TDQS A 4.1](https://tdqs.dev/reports/z2eflhoo4g/badge.svg)](https://tdqs.dev/reports/z2eflhoo4g)
[![Listed on clauderules.net](https://clauderules.net/api/badge/io-github-stayfinmatch-skdatalabs-b2b-mcp)](https://clauderules.net/mcp/io-github-stayfinmatch-skdatalabs-b2b-mcp)
[![Hugging Face Datasets](https://img.shields.io/badge/Hugging_Face-50_Public_Datasets-f59e0b)](https://huggingface.co/SkDataLabs)
[![Base ERC-8004 #1234430](https://img.shields.io/badge/Base_ERC--8004-%231234430-8b5cf6)](https://8004scan.io/agents/base/1234430)

Official **zero-dependency**, **single-origin** Model Context Protocol (`MCP`) server for **SK Data Labs** (`io.github.Stayfinmatch/skdatalabs-b2b-mcp` in the Official MCP Registry):

- **`--b2b` (`https://b2b.skdatalabs.com/mcp/b2b`)**: 46 primary government & statutory B2B registries (`SEC EDGAR Form D`, `USDOT FMCSA` freight brokers, `CMS NPPES` 7M+ clinicians, `USAspending.gov`, `UK SRA/FCA/ARB/BACP`, `DE Steuerberater`, `FR RGE/Experts-Comptables`, `NL NOvA`, `CH Doktor.ch`) with `0%` crypto clutter.
- **`--kyb` (`https://kyb.skdatalabs.com/mcp/kyb`)**: 9-chain USDT/USDC freeze preflight (`EVM`, `Solana SPL & Token-2022 TLV`, `TRON`), `Starknet SNIP-6`, `Celo`, `Circle Arc`, `$0.01` `OFAC SDN` sanctions screen (`/v1/kyb/sanctions-check`), and deterministic `ISO-13616 IBAN MOD-97` + `EU VIES VAT` + `GLEIF LEI` supplier invoice firewall.
- **Default (`https://api.skdatalabs.com/mcp`)**: Combined backward-compatible Streamable-HTTP MCP gateway.

> **Supply-Chain & Security Invariant:** `0` external npm dependencies. `0` private keys accepted or stored. Outbound requests are strictly pinned to `ALLOWED_SKDL_HOSTS` (`*.skdatalabs.com`) so bearer credentials can never be relayed to third-party origins.

<!-- SKDL_TDQS_CLAUDE_PLUGIN_START -->
<!-- SKDL_TDQS_PLUGIN_START -->
## 1-Command Install: xAI Grok Build, Grok Bot, Cursor, Claude Code & Codex

**xAI Grok Build CLI & Plugin Marketplace (`grok`):**
```bash
grok mcp add --transport http skdatalabs-b2b https://b2b.skdatalabs.com/mcp
grok mcp add --transport http skverity-kyb https://kyb.skdatalabs.com/mcp
grok plugin install skdatalabs-b2b --trust
```

**Grok Bot & Grok Build Agents Window / Cursor:**
- **B2B Registries MCP URL:** `https://b2b.skdatalabs.com/mcp`
- **SKVerity KYB Firewall MCP URL:** `https://kyb.skdatalabs.com/mcp`
- **Grok Build / Cursor Deeplink:** `cursor://anysphere.cursor-deeplink/mcp/install?name=skdatalabs-b2b&config=eyJ1cmwiOiJodHRwczovL2IyYi5za2RhdGFsYWJzLmNvbS9tY3AifQ%3D%3D`

**Claude Code CLI & Plugin Marketplace (includes `/b2b-leads` & `/kyb-firewall`):**
```bash
claude mcp add --transport http skdatalabs-b2b https://b2b.skdatalabs.com/mcp
claude mcp add --transport http skverity-kyb https://kyb.skdatalabs.com/mcp
claude mcp add skdatalabs-stdio -- npx -y skdatalabs-b2b-mcp
```
```text
/plugin marketplace add Stayfinmatch/skdatalabs-b2b-scrapers-mcp
/plugin install skdatalabs-b2b@skdatalabs-marketplace
```

**`~/.grok/config.toml` & `~/.codex/config.toml`:**
```toml
[mcp_servers.skdatalabs_b2b]
url = "https://b2b.skdatalabs.com/mcp"

[mcp_servers.skverity_kyb]
url = "https://kyb.skdatalabs.com/mcp"
```

> **Instant Zero-Signup Trial & `$5.00` Card / Crypto Starter Pack:** Your first **3 calls/month** return live evaluated KYB verdicts and live 2-row B2B registry previews at `$0.00` (with masked email/phone). Unlock full unmasked production rows via **`$5.00` Card / Apple Pay (500-Credit Starter Pack)**: https://whop.com/checkout/plan_0hjWNvwQ5fXUV or `x402` Base/Solana USDC (`https://b2b.skdatalabs.com/packs`).
<!-- SKDL_TDQS_PLUGIN_END -->

## 1-Command Install: Claude Code Plugin, Cursor, VS Code Copilot & OpenAI Codex

**Claude Code CLI (B2B Registries + SKVerity KYB Firewall):**
```bash
claude mcp add --transport http skdatalabs-b2b https://b2b.skdatalabs.com/mcp
claude mcp add --transport http skverity-kyb https://kyb.skdatalabs.com/mcp
claude mcp add skdatalabs-stdio -- npx -y skdatalabs-b2b-mcp
```

**Claude Code Plugin Marketplace (includes `/b2b-leads` & `/kyb-firewall` slash commands):**
```text
/plugin marketplace add Stayfinmatch/skdatalabs-b2b-scrapers-mcp
/plugin install skdatalabs-b2b@skdatalabs-marketplace
```

**OpenAI Codex (`~/.codex/config.toml`):**
```toml
[mcp_servers.skdatalabs_b2b]
url = "https://b2b.skdatalabs.com/mcp"

[mcp_servers.skverity_kyb]
url = "https://kyb.skdatalabs.com/mcp"
```

> **Instant Zero-Signup Trial & `$5.00` Card / Crypto Starter Pack:** Your first **3 calls/month** return live evaluated KYB verdicts and live 2-row B2B registry previews at `$0.00` (with masked email/phone). Unlock full unmasked production rows via **`$5.00` Card / Apple Pay (500-Credit Starter Pack)**: https://whop.com/checkout/plan_0hjWNvwQ5fXUV or `x402` Base/Solana USDC (`https://b2b.skdatalabs.com/packs`).
<!-- SKDL_TDQS_CLAUDE_PLUGIN_END -->

## Quick Connect (`Claude Code`, `Cursor`, `Claude Desktop`)

Connect focused B2B or KYB MCP servers via `npx`:

```bash
claude mcp add skdatalabs-b2b -- npx -y skdatalabs-b2b-mcp@latest --b2b
claude mcp add skverity-kyb -- npx -y skdatalabs-b2b-mcp@latest --kyb
```

Persist an API key locally (`~/.skdatalabs/credentials.json`, mode `0600`) with zero IDE restart:

```bash
npx -y skdatalabs-b2b-mcp@latest set-key skv_live_YOUR_KEY
```

## Run Zero-Dependency Unit Test Suite (`5/5` Node TAP Tests)

Execute in an isolated `/tmp` subshell (`macOS zsh` & `Linux bash` ready):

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
- **SKVerity KYB & Treasury Firewall Docs**: [https://kyb.skdatalabs.com/docs](https://kyb.skdatalabs.com/docs)
- **50 Public Dataset Mirrors**: [https://huggingface.co/SkDataLabs](https://huggingface.co/SkDataLabs)
- **License**: MIT (`LICENSE`)
