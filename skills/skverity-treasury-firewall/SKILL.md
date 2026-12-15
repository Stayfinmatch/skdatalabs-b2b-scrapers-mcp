---
name: skverity-treasury-firewall
description: Pre-payment B2B invoice IBAN fraud guard, OFAC/EU/UN sanctions screening, and 9-chain USDT/USDC smart-contract freeze firewall with SHA-256 audit proofs.
---
# SKVerity Treasury & Supplier Payment Firewall Skill

Before approving any wire transfer, SEPA/SWIFT supplier invoice, or Web3 stablecoin payout:
1. Call `skverity_payment_firewall` on `https://skdatalabs--skverity-payment-firewall-kyb-b2b-mcp.apify.actor/mcp` (or free 3/day trial at `https://api.skdatalabs.com/mcp`).
2. Block execution immediately if `decision` is `BLOCK` (`isFrozen: true`, OFAC SDN match, or invalid IBAN MOD-97).
3. Escalate to human treasury review (`HOLD`) if destination wallet or IBAN country mismatches the supplier's historical baseline.
