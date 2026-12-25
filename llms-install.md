# Cline & AI Agent Installation Guide (`skdatalabs-b2b-mcp` v2.6.0)

`skdatalabs-b2b-mcp` (`v2.6.0`) connects directly over Streamable-HTTP or pinned Node.js `>=18` stdio with zero external npm dependencies and strict `*.skdatalabs.com` single-origin security.

## Recommended `mcpServers` Configuration (Pinned `v2.6.0` stdio)

```json
{
  "mcpServers": {
    "skdatalabs-b2b": {
      "command": "npx",
      "args": ["skdatalabs-b2b-mcp@2.6.0", "--b2b"],
      "disabled": false,
      "autoApprove": []
    },
    "skverity-kyb": {
      "command": "npx",
      "args": ["skdatalabs-b2b-mcp@2.6.0", "--kyb"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Direct Streamable-HTTP Endpoints

- **B2B Regulatory Registries (`46` official sources)**: `https://b2b.skdatalabs.com/mcp`
- **Supplier KYB, VIES/IBAN, Sanctions & 9-Chain Freeze Firewall**: `https://kyb.skdatalabs.com/mcp`
- **Combined Gateway**: `https://api.skdatalabs.com/mcp`

## Quick Verification After Install

Call `browse_agent_data_store` on `skdatalabs-b2b` with `{}` or `screen_sanctions_fast` on `skverity-kyb` with `{"name": "Acme Corp"}` to confirm live JSON responses.
