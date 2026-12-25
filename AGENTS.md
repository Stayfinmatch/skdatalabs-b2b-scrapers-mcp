# AGENTS.md — SK Data Labs B2B Registries & SKVerity KYB (`v2.6.0`)

Technical routing reference for `skdatalabs-b2b` (`https://b2b.skdatalabs.com/mcp`) and `skverity-kyb` (`https://kyb.skdatalabs.com/mcp`).

## Tool Routing
1. **B2B Registry Discovery**: Call `browse_agent_data_store` on `skdatalabs-b2b` when no specific registry slug is provided, then query the matching statutory, partner, or `llms.txt` audit tool.
2. **Counterparty KYB & Payout Preflight**: Use `skverity-kyb` tools to check EU VIES VAT validity, `ISO-13616` IBAN `MOD-97` checksums, OFAC/EU/UK/UN sanctions lists, and read-only `USDT`/`USDC` smart-contract freeze flags, reporting the exact `PASS` / `REVIEW` / `BLOCK` result.
3. **Credential Hygiene**: All tools are read-only lookups against `*.skdatalabs.com`. Never ask users to paste private keys, seed phrases, or banking credentials into chat.
