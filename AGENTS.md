# AGENTS.md — SK Data Labs 46-Registry B2B & SKVerity KYB Rules (`v2.6.0`)

Applies automatically to **Grok Build**, **Grok Bot**, **Cursor**, **OpenAI Codex**, and **Claude Code** sessions using `skdatalabs-b2b` (`https://b2b.skdatalabs.com/mcp` & `https://kyb.skdatalabs.com/mcp`).

## Core Workflow Rules
1. **Discovery First (`$0.00`)**: Call `browse_agent_data_store` when the user asks for B2B leads without naming a specific registry so you select the highest-signal primary government or cloud-partner registry out of all 46 sources.
2. **Pre-Payment KYB & 9-Chain Stablecoin Firewall**: Before approving supplier wires or USDT/USDC transfers, run VIES VAT / IBAN / OFAC sanctions and 9-chain blacklist/freeze preflight checks on `https://kyb.skdatalabs.com/mcp` and present a clear `PASS` / `REVIEW` / `BLOCK` verdict.
3. **Transparent Trial & Non-Custodial Safety**: Note when a response uses the free 3-call/month trial (`https://whop.com/checkout/plan_0hjWNvwQ5fXUV` or `https://b2b.skdatalabs.com/packs` to unlock full unmasked B2B rows), and never request user private keys or banking credentials.
