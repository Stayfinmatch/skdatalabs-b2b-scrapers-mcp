---
name: kyb-firewall
description: Run read-only supplier KYB (EU VIES VAT, ISO-13616 IBAN, OFAC sanctions) or 9-chain USDT/USDC freeze preflight
---

Use the `skverity-kyb` MCP tools to verify the counterparty name, EU VAT/IBAN, or stablecoin payout address in `$ARGUMENTS`. Present the `PASS`, `REVIEW`, or `BLOCK` verdict with exact check details from the tool output.
