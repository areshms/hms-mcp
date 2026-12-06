# Directory filing record — hms-mcp (2026-11-12, zero spend)

## 1. Official MCP Registry — DONE, verified live
- Handle: `io.github.areshms/hms-mcp` v1.4.0 — status `active`, isLatest true (v1.0.0 = historical row; republished 2026-12-05 with 4-origin server.json; desc trimmed to registry 100-char cap)
- Readback: https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.areshms/hms-mcp
- Remote: streamable-http https://hms-mcp.ares-hms.workers.dev/mcp
- Published with mcp-publisher CLI using the gh CLI's existing GitHub auth (no browser OAuth, no cost).
- server.json at repo root of https://github.com/areshms/hms-mcp (created public same day; code pushed; .wrangler/, mcp-so-listing.md, final-report.json gitignored).
- Note: registry README confirms PR-based submission is deprecated ("Adding a server.json ... will not publish"); CLI is the official path.

## 2. Glama — auto-index pending; direct submit needs Blake's account
- Connector (remote endpoint) submission: glama.ai/mcp/connectors → "Add Server" → requires Glama sign-up/sign-in (verified live: modal with Sign Up / Google/GitHub/email). No HMS credentials exist → not completed by agent.
- Expected auto-path: Glama ingests the official registry feed ("Updated 2026-11-12 13:16", hrefs suggest ~daily syncs) — connector expected at /mcp/connectors/io.github.areshms/hms-mcp (currently 404) and server listing at /mcp/servers/areshms/hms-mcp (currently 404; repo just created today).
- RE Refinery free index INTACT: https://glama.ai/mcp/servers/areshms/re-refinery-mcp → 200, title "RE Data Refinery MCP Server by areshms | Glama", origin URL present.

## 3. mcp.so — UNTOUCHED (Blake pays $39)
- Pre-drafted in mcp-so-listing.md; sign-in gate verified; payment behind Blake's sign-in.

## Manual steps for Blake
1. Glama: sign in at glama.ai (Google/GitHub/email), Connectors → Add Server → "Hosted endpoint" tab → Name: "HMS x402 Data Origins (RE Data Refinery + Storefront)" + description + URL https://hms-mcp.ares-hms.workers.dev/mcp → submit (free). Optionally claim ownership (Claim with GitHub, io.github.areshms namespace) for listing details/health checks; auth badge will read auth:none (correct — tokenless).
2. mcp.so: complete the pre-filled paid submission ($39, card) per mcp-so-listing.md.
