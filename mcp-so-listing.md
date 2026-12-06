# mcp.so submission — hms-mcp (Remote Server)

## Submission form (https://mcp.so/submit?type=remote-server)
- **Remote endpoint URL:** https://hms-mcp.ares-hms.workers.dev/mcp
- **Name:** HMS x402 Data Origins (RE Data Refinery + Storefront)
- **Path taken:** "Remote Server" tab → paid submission $39 one-time → "Pay and submit automatically"

## What the $39 paid listing includes (read live from mcp.so/submit, 2026-11-12)
- Publish immediately without review
- Verified badge
- Featured and priority placement
- Dofollow project link
- One-time fee (not per-endpoint, not recurring)

## mcp.so listing model (verified live)
- Types accepted: MCP Server (GitHub repo), **Remote MCP Server (hosted endpoint URL)**, MCP Client, AI Product; free-form: CLI tools, Agent Skills, Loops.
- Remote Server tab fields: Remote endpoint URL* + Name*.
- No free-review option visible on the current page (Aug-2026 notes' free queue no longer shown); paid is the only listing button.
- Each listing gets its own page with setup instructions + ready-to-copy configs for Claude/Cursor/VS Code.

## Description text (if a description field appears)
Remote MCP server over four HMS x402 origins: RE Data Refinery (scored Ohio real-estate data — preforeclosures across 19 counties, foreclosures, tax-sales, auctions, cash-buyers, property detail/price/tax/schools; $0.02–$2.50/call), HMS Storefront Data (verified daily car-rental rates $0.03/call, truck sleep-stops), and HMS Data Catalog (SAM.gov FSD $0.03, Columbus/Cleveland permits $0.05, EDGAR filings $0.05, USAspending awards $0.05 + $0.25 custom NAICS slice, FDA/NHTSA recalls $0.03). Free health/coverage tools let agents verify record counts before paying; 38 tools total (15 RE + 14 SF + 2 trending + 6 catalog + meta). Tokenless: paid tools return the origin's x402 v2 Payment Required challenge (USDC on Base, Coinbase CDP facilitator); settle and re-call with x402_payment. Endpoint: https://hms-mcp.ares-hms.workers.dev/mcp

## Payment flow expectation
"Pay and submit automatically" → sign-in gate (if not signed in) → Stripe checkout (card entry = Blake). Agent must NOT pay.

## Live verification (2026-11-12)
- Browser probe: form filled (URL + Name), clicked "Pay and submit automatically" → confirmed redirect to https://mcp.so/sign-in?callbackUrl=%2Fsubmit%3Ftype%3Dremote-server, body: "Please sign in to submit a server." (Google / GitHub / Email+Password). No payment page without sign-in. Screenshot: .config/browser-harness/tmp/p-42a161c37a89/shot.png
- Endpoint ladder: initialize 200 → notifications/initialized 202 → tools/list 200 (38 tools) → hms_get_origins live → refinery_search $0.05 + sf_v1_rental_rates $0.03 both return tokenless 402 x402-v2 passthrough (USDC 0x8335…2913 @ eip155:8453, facilitator api.cdp.coinbase.com) → 6 free tools live (health/coverage/credits, truck sleep-stops).
- Note: Python-urllib requests get CF 403 (bot block); curl from a real UA is fine. mcp.so's endpoint validator and real agents are unaffected.
