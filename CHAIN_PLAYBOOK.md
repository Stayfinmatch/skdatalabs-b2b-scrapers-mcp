# SKVerity v3.9.0 — Complete Chain-by-Chain Agent & Engineer Integration Playbook
> Canonical Reference for Autonomous AI Agents (Claude, Cursor, ChatGPT, OpenClaw, LangGraph, x402 Clients), Treasury Engineers & OTC Desks.
> Production Gateway: https://api.skdatalabs.com | Machine Matrix: https://api.skdatalabs.com/v1/kyb/supported-chains | OpenAPI 3.1: https://api.skdatalabs.com/openapi.json | Remote MCP: https://api.skdatalabs.com/mcp

## 1. Core Architectural Principle: Same Endpoints, Unified Multi-Chain Routing
SKVerity exposes stable, unchanging REST/x402 endpoints (`/v1/kyb/payment-firewall`, `/v1/kyb/wire-preflight`, `/v1/kyb/address-poisoning-guard`, `/v1/kyb/approval-drain-audit`, `/v1/accounting/stablecoin-reconcile`) while routing under the hood to **chain-native contract & account state engines** across **9 primary blockchains** (`tron`, `solana`, `ethereum`, `base`, `bsc`, `arbitrum`, `polygon`, `optimism`, `avalanche`) plus `stellar` and `xrpl`.

### Mandatory Address Disambiguation Rules for Agents
1. **TRON (`T...`, 34-char Base58Check, 25 decoded bytes):** Automatically routed to `chain="tron"`. Checksum is verified via double-SHA256 before charging ($0 on typo).
2. **Solana (32-44 char Base58, strictly 32 decoded bytes):** Automatically routed to `chain="solana"`. SKVerity natively handles **both** a Solana System Owner Wallet pubkey AND a direct SPL / Token-2022 Associated Token Account (ATA) pubkey (automatically resolving & screening the underlying owner wallet against OFAC).
3. **7-Chain EVM (`0x...`, 40 hex chars):** Because the exact same `0x...` address exists across Ethereum L1, Base, BNB Chain, Arbitrum One, Polygon PoS, OP Mainnet, and Avalanche C-Chain:
   - **When paying on a known network:** ALWAYS pass `chain="<target_network>"` and `token="<symbol_or_contract>"` (e.g. `?wallet=0x...&chain=arbitrum&token=USDT0`).
   - **When evaluating an unknown counterparty 0x wallet across L2s:** Pass `chains="all_evm"` (or `chains="arbitrum,polygon,optimism,avalanche"`) to execute parallel 1-HTTP JSON-RPC 2.0 batch sweeps across all EVM networks in a single call.

## 2. Chain-by-Chain Canonical Contracts, Freeze Mechanics & Asset Traps

### A. Solana Mainnet (`chain="solana"` | CAIP-2: `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`)
Unlike EVM chains, Solana does NOT store blacklists in a single mapping contract. Issuers freeze a recipient's specific **Associated Token Account (ATA)** via the Mint's `freezeAuthority` (`account.data.parsed.info.state === "frozen"`), or exercise **Token-2022 `PermanentDelegate`** seizure authority.
- **Circle Native USDC (`token="USDC"`):** Mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | Program: SPL Token (`TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA`) | 6 decimals | Check: ATA `state === "frozen"`.
- **Tether Native USDT (`token="USDT"`):** Mint `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB` | Program: SPL Token (`TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA`) | 6 decimals | Check: ATA `state === "frozen"`.
- **PayPal / Paxos PYUSD (`token="PYUSD"`):** Mint `2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo` | Program: SPL Token-2022 (`TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`) | 6 decimals | Check: Token-2022 ATA `state === "frozen"` + active `PermanentDelegate` issuer seizure capability.
- **Agent Rule for Uninitialized ATAs (`ataExists: false`):** If a clean Solana recipient has not yet opened an ATA for `USDC`/`USDT`, SKVerity returns `verdict: "PASS"` with `safeTransferPayload.requiresIdempotentAtaCreation: true` and `tokenProgramId`. Your signing wallet should prepend `CreateAssociatedTokenAccountIdempotent` (~0.00203928 SOL rent). If an ATA is `"frozen"`, both incoming and outgoing SPL transfers revert on-chain (`TokenError::AccountFrozen`) and SKVerity returns `verdict: "FAIL"` / `BLOCK_PAYMENT`.

### B. Arbitrum One (`chain="arbitrum"` | `eip155:42161`), Polygon PoS (`chain="polygon"` | `eip155:137`) & OP Mainnet (`chain="optimism"` | `eip155:10`)
All three L2 networks use **Omnichain `USD₮0`** (`WithBlockedList.sol`), where calling legacy Tether `isBlackListed(address)` (`0xe47d6060`) REVERTS on-chain! SKVerity queries the canonical `isBlocked(address)` (`0xfbac3951`) selector and catches deprecated bridged tokens that exchanges refuse to credit:
- **Arbitrum One (`eip155:42161`):**
  - Native `USDC`: `0xaf88d065e77c8cC2239327C5EDb3A432268e5831` (`isBlacklisted(address)` `0xfe575a87`)
  - Canonical `USDT0` (alias `USDT`): `0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9` (`isBlocked(address)` `0xfbac3951`)
  - Deprecated Bridged `USDC.e` (flagged `REVIEW`): `0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8`
- **Polygon PoS (`eip155:137`):**
  - Native `USDC`: `0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359` (`isBlacklisted(address)` `0xfe575a87`)
  - Canonical `USDT0` (`UChildUSDT0`, alias `USDT`): `0xc2132D05D31c914a87C6611C10748AEb04B58e8F` (`isBlocked(address)` `0xfbac3951`)
  - Deprecated Bridged `USDC.e` (flagged `REVIEW`): `0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174`
- **OP Mainnet (`eip155:10`):**
  - Native `USDC`: `0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85` (`isBlacklisted(address)` `0xfe575a87`)
  - Canonical `USDT0` (`TetherTokenOFTExtension`, alias `USDT`): `0x01bFF41798a0BcF287b996046Ca68b395DbC1071` (`isBlocked(address)` `0xfbac3951`)
  - Deprecated Bridged `USDC.e` (flagged `REVIEW`): `0x7F5c764cBc14f9669B88837ca1490cCa17c31607`
  - Deprecated Legacy Bridged `USDT` (flagged `REVIEW` — uncredited by exchanges like Backpack & Conduit!): `0x94b008aA00579c1307B0EF2c499aD98a8ce58e58`

### C. Avalanche C-Chain (`chain="avalanche"` | `eip155:43114`)
- Native `USDC`: `0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E` (`isBlacklisted(address)` `0xfe575a87`)
- Tether Native `USDT`: `0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7` (`isBlocked(address)` `0xfbac3951`)
- Deprecated Avalanche Bridge `USDC.e` (flagged `REVIEW`): `0xA7D7079b0FEaD91F3e65f86E8915Cb59c1a4C664`

### D. TRON (`chain="tron"`), Ethereum L1 (`chain="ethereum"`), BNB Smart Chain (`chain="bsc"`), Base (`chain="base"`), Stellar & XRPL
- **TRON Mainnet:** TRC-20 `USDT` (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`) — bypasses `java-tron #6523` NPE, detects **Pending Tether MultiSig** `addBlackList(0x0ecb93c0)` proposals on `TWd4WrZ9wn84f5x1hZhL4DHvk738ns5jwb`, and catches the **Post-Freeze Incoming Sinkhole Trap** (`canReceiveTokens=true, canSendTokens=false`, where incoming USDT transfers succeed on-chain and permanently lock funds!).
- **Ethereum L1 (`eip155:1`):** `USDT` (`0xdAC1...1ec7` + Pending MultiSig `0xC6CD...a828`), `USDC` (`0xA0b8...eB48`), `RLUSD` (`0x8292...17eD` `accountPaused`), `PYUSD` (`0x6c3e...A0e8` `isFrozen`).
- **BNB Smart Chain (`eip155:56`):** `USDT` (`0x55d3...7955`), `USDC` (`0x8AC7...d580d`), `USD1` (`0x8d0D...08B0d`), `U` (`0xcE24...fe9ad`), plus BEP-702 `CAS20` (`0xCA52...`) policy registry & cross-chain Ethereum L1 blacklist contagion check.
- **Base Mainnet (`eip155:8453`):** Circle Native `USDC` (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`).
- **Stellar (`stellar:pubnet`) & XRPL (`xrpl:mainnet`):** Checks `USDC` Horizon trustline `is_authorized` and Ripple `RLUSD` `freeze_peer` / missing trustlines.

## 3. Inspection Network vs. x402 Payment Settlement Network Matrix
The network you **inspect** is completely independent of the network you use to **pay** the $0.01–$0.22 x402 fee:
- **Base (`eip155:8453`):** Native USDC (6 dec, Gasless EIP-3009) -> Coinbase CDP + PayAI Facilitator.
- **BNB Smart Chain (`eip155:56`):** Gasless EIP-3009 `USD1` & `U` (0 BNB gas!) + Permit2 `USDC`/`USDT` (18 dec) -> PayAI / Binance B402.
- **Arbitrum (`eip155:42161`), Polygon (`eip155:137`), Avalanche (`eip155:43114`):** Native USDC (6 dec, Gasless EIP-3009) -> PayAI Facilitator + Dexter HA backup.
- **OP Mainnet (`eip155:10`):** Native USDC (6 dec, Gasless EIP-3009) -> Dexter Facilitator + PayAI backup.
- **Solana (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`):** Native SPL USDC (6 dec, sponsored `extra.feePayer`) -> PayAI + Dexter + Coinbase CDP (payTo: HfrDTcGqkKDYs9L3mc6WQ5DgCuDZbC2WVAvW3btTyntF).
- **Headless Bulk API Key (`skv_live_...`, $0.058–$0.083/call):** Send $5/$29/$99/$299 on TRON (`TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P`) or any of the 7 EVM chains (`0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`) and POST `{ "txHash": "...", "chain": "..." }` to `https://api.skdatalabs.com/v1/billing/verify-tx`.

## 4. Deterministic Agent Action Matrix (`firewallDecision` & `verdict`)
- `ALLOW_PAYMENT` / `PASS`: Live target-chain contract/ATA verified clean, 0 direct/1-hop OFAC matches, 0 pending MultiSig freezes, and D1 supplier wallet continuity matched (or recorded). Safe to sign `safeTransferPayload`.
- `HOLD_FOR_HUMAN_REVIEW` / `REVIEW`: Unapproved D1 supplier wallet swap, deprecated bridged `USDC.e` / legacy-USDT requested, cross-chain Ethereum L1 blacklist contagion on identical `0x` EOA, indirect 1-hop OFAC exposure, or degraded upstream RPC (`checksCoverage.allRequiredChecksCompleted === false`). Pause autonomous execution and escalate to human treasury operator.
- `BLOCK_PAYMENT` / `FAIL`: Confirmed active on-chain token/ATA freeze, unexecuted Tether MultiSig freeze proposal in mempool/queue, direct US Treasury OFAC SDN/CSL designation, or confirmed vanity address-poisoning clone. Abort transaction immediately.

## 5. Copy-Paste Agent & cURL Recipes by Network
- **Solana USDC/USDT/PYUSD Firewall:** `GET https://api.skdatalabs.com/v1/kyb/payment-firewall?wallet=7EcDhSYGxXyscszYEp35KHN8vvw3svAuLKTzXwCFLtV&chain=solana&token=USDC&supplier=HeliusLabs`
- **Arbitrum / Polygon / OP Mainnet USD₮0 Preflight:** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A&chain=optimism&token=USDT0&amountUsd=2500`
- **7-Chain Parallel EVM Sweep on Unknown 0x Counterparty:** `GET https://api.skdatalabs.com/v1/kyb/wire-preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A&chains=all_evm`
- **TRON TRC-20 USDT + Pending MultiSig + D1 Continuity:** `GET https://api.skdatalabs.com/v1/kyb/payment-firewall?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&chain=tron&token=USDT&supplier=ApexComponents`
- **Zero-Cost Schema Preview on Any Route ($0.00):** Append `&sample=1` to any URL above.
