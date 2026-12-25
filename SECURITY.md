# Security Policy (`skdatalabs-b2b-mcp` v2.6.0)

## Architecture & Supply-Chain Boundaries
- **Zero External Dependencies**: `bin/skdatalabs-b2b-mcp.mjs` uses strictly built-in Node.js (`>=18.0.0`) standard library modules (`node:fs`, `node:https`, `node:os`, `node:path`, `node:readline`) with `0` third-party npm packages.
- **Strict Single-Origin Host Allowlist**: Outbound HTTPS calls are restricted to `ALLOWED_SKDL_HOSTS` (`api.skdatalabs.com`, `b2b.skdatalabs.com`, `kyb.skdatalabs.com`, `skdatalabs.com`). Optional API keys stored locally in `~/.skdatalabs/credentials.json` (`0600`) are never transmitted to third-party origins.
- **Read-Only Public Registry & Compliance Scope**: All tools perform read-only lookups against official government/regulatory directories, sanctions lists, VAT/IBAN validators, and public blockchain contract freeze states. No private keys, seed phrases, or banking credentials are requested or accepted.

## Reporting Vulnerabilities
Report security issues to `stefan@skdatalabs.com`.
