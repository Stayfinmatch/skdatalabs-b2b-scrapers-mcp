# Cline & AI Agent One-Click Installation Guide (`skdatalabs-b2b-mcp`)

`skdatalabs-b2b-mcp` works out of the box with **zero API keys required** for initial setup (includes 3 free monthly trial calls on paid B2B/KYB tools, plus unlimited free system discovery; optional `SKVERITY_API_KEY` or `x402` USDC auto-pay for high-volume usage).

## Recommended `mcpServers` Configuration (stdio via `npx`)

```json
{
  "mcpServers": {
    "skdatalabs-b2b-kyb": {
      "command": "npx",
      "args": ["-y", "skdatalabs-b2b-mcp"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Direct Streamable-HTTP Endpoints

- **Unified B2B + KYB Hub**: `https://api.skdatalabs.com/mcp`
- **B2B Registries Spoke**: `https://b2b.skdatalabs.com/mcp/b2b`
- **9-Chain KYB & Sanctions Spoke**: `https://kyb.skdatalabs.com/mcp/kyb`

## Quick Verification After Install

Call `screen_sanctions_fast` with `{"name": "Acme Corp"}` to verify live `<500ms` OFAC/EU/UK sanctions screening.
