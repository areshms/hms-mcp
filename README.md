# hms-mcp — HMS x402 Data Origins MCP Server

Remote MCP server (Streamable HTTP) that exposes **both HMS x402 data origins** as MCP tools for AI agents. **Tokenless**: no API keys, no wallets. Free tools answer directly; paid tools surface the origin's **x402 v2 Payment Required** challenge (USDC on Base) so an x402-capable agent can settle and re-call.

- **Endpoint:** `https://hms-mcp.ares-hms.workers.dev/mcp`
- **Transport:** Streamable HTTP (POST, JSON-RPC 2.0). No SSE required.
- **Owner:** HMS LLC (Blake Hightower) — `areshms`

## Origins behind this server

| Origin | Base URL | openapi.json |
|---|---|---|
| RE Data Refinery | https://re-data-refinery.ares-hms.workers.dev | [/openapi.json](https://re-data-refinery.ares-hms.workers.dev/openapi.json) |
| HMS Storefront Data | https://storefront-data-hms.ares-hms.workers.dev | [/openapi.json](https://storefront-data-hms.ares-hms.workers.dev/openapi.json) |

## Connect (ready-to-copy configs)

```json
{ "mcpServers": { "hms-mcp": { "url": "https://hms-mcp.ares-hms.workers.dev/mcp" } } }
```

## Tools (38 = 37 route tools + 1 meta)

| Tool | Origin | Price (per call) |
|---|---|---|
| `refinery_auctions` | RE | $0.05 |
| `refinery_cash_buyers` | RE | $0.5 (dynamic) |
| `refinery_coverage` | RE | $0 |
| `refinery_credits` | RE | $0 |
| `refinery_foreclosures` | RE | $0.05 |
| `refinery_health` | RE | $0 |
| `refinery_preforeclosures` | RE | $0.05 |
| `refinery_properties` | RE | $0.03 |
| `refinery_properties_zpid` | RE | $0.03 |
| `refinery_properties_zpid_price_history` | RE | $0.02 |
| `refinery_properties_zpid_schools` | RE | $0.02 |
| `refinery_properties_zpid_tax_history` | RE | $0.02 |
| `refinery_search` | RE | $0.05 |
| `refinery_tax_sales` | RE | $0.05 |
| `refinery_v1_coverage` | RE | $0 |
| `sf_ev_charging` | SF | $0.05 |
| `sf_gta6_outliers` | SF | $0 |
| `sf_health` | SF | $0 |
| `sf_park_campgrounds` | SF | $0.03 |
| `sf_person_enrich` | SF | $0.15 |
| `sf_rest_areas` | SF | $0.02 |
| `sf_sentiment` | SF | $1 |
| `sf_summarize` | SF | $1 |
| `sf_text_rewrite` | SF | $1 |
| `sf_v1_coverage` | SF | $0 |
| `sf_v1_rental_rates` | SF | $0.03 |
| `sf_v1_truck_fuel_prices` | SF | $0.02 |
| `sf_v1_truck_sleep_stops` | SF | $0.05 |
| `sf_web_search` | SF | $0.02 |
| `trending_v1_trending` | TR | $0.03 |
| `trending_v1_trending_batch` | TR | $0.5 |
| `dc_edgar` | DC | $0.05 |
| `dc_permits` | DC | $0.05 |
| `dc_recalls` | DC | $0.03 |
| `dc_sam_fsd` | DC | $0.03 |
| `dc_usaspending` | DC | $0.05 |
| `dc_usaspending_custom` | DC | $0.25 |
| `hms_get_origins` | META | $0 |
| RE Data Refinery | https://re-data-refinery.ares-hms.workers.dev | [/openapi.json](https://re-data-refinery.ares-hms.workers.dev/openapi.json) |
| HMS Storefront Data | https://storefront-data-hms.ares-hms.workers.dev | [/openapi.json](https://storefront-data-hms.ares-hms.workers.dev/openapi.json) |

## Connect (ready-to-copy configs)

```json
{ "mcpServers": { "hms-mcp": { "url": "https://hms-mcp.ares-hms.workers.dev/mcp" } } }
```

## Tools (38 = 37 route tools + 1 meta)

| Tool | Maps to | Price (per call) |
|---|---|---|

## How paid tools work (tokenless)

1. Call a paid tool. The wrapper forwards to the origin and returns its **HTTP 402** payload, including the x402 v2 challenge (`network: eip155:8453` (Base), `token`: USDC, `amount`, `receiver`, `facilitator`).
2. Settle the challenge with any x402 client (USDC on Base).
3. Re-call the **same tool with the same params**, passing the produced header value as `x402_payment` — the wrapper forwards it as `X-PAYMENT` and returns your data.

The wrapper never holds funds or keys. Prices are set by the origin workers.

## Deployment

Cloudflare Worker (plain JS, no build step): `npx wrangler deploy` in this directory. Uses Cloudflare **service bindings** to call the two origin workers on the same account (`re-data-refinery`, `storefront-data-hms`) — same-account `*.workers.dev` fetches are blocked (error 1042) without bindings.

Local verification:
```bash
curl -s -X POST https://hms-mcp.ares-hms.workers.dev/mcp -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}'
```

## Known limitation

Cloudflare's workers.dev edge bans the bare `Python-urllib/x` client signature (error 1010, `browser_signature_banned`) across all `*.workers.dev` hosts — this is zone-level, not something this worker can allowlist. Python clients that send any normal `User-Agent` (e.g. requests with a browser-like UA) are unaffected.

## License

MIT
