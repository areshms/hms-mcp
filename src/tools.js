// AUTO-GENERATED from the openapi.json of both HMS origins (RE Data Refinery, HMS Storefront Data) on 2026-11-12.
// Per-tool 'price' is USD per call, from each origin's live x-payment-info declarations.
export const ORIGINS = [
  {
    "id": "re",
    "name": "RE Data Refinery",
    "base": "https://re-data-refinery.ares-hms.workers.dev",
    "openapi": "/openapi.json"
  },
  {
    "id": "sf",
    "name": "HMS Storefront Data",
    "base": "https://storefront-data-hms.ares-hms.workers.dev",
    "openapi": "/openapi.json"
  },
  {
    "id": "dc",
    "name": "HMS Data Catalog",
    "base": "https://hms-data-catalog.ares-hms.workers.dev",
    "openapi": "/openapi.json"
  }
];

export const TOOLS = [
  {
    "name": "refinery_auctions",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/auctions",
    "description": "Combined foreclosure + tax-sale + auction leads \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "city": {
        "type": "string",
        "description": "Ohio city filter"
      },
      "status": {
        "type": "string",
        "description": "Filter by status, e.g. active"
      },
      "zip": {
        "type": "string",
        "description": "5-digit ZIP filter"
      },
      "type": {
        "type": "string",
        "description": "Auction type filter"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_cash_buyers",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/cash-buyers",
    "description": "Cash-buyer intelligence \u2014 $0.50 (zip rollup) / $2.50 (parcel evidence) per call",
    "price": 0.5,
    "price_qualifier": "zip rollup",
    "params": {
      "zip": {
        "type": "string",
        "description": "5-digit ZIP (e.g. 43211) \u2014 buyer rollup, $0.50"
      },
      "parcel": {
        "type": "string",
        "description": "Franklin County parcel digits, e.g. 01000051500 \u2014 deed evidence, $2.50"
      },
      "limit": {
        "type": "integer",
        "description": "Top buyers returned for ZIP queries (default 10, cap 50)"
      },
      "min_score": {
        "type": "integer",
        "description": "Buyer score floor 0-100"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_coverage",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/coverage",
    "description": "Free \u2014 real record counts per dataset",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_credits",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/credits",
    "description": "Free \u2014 data provider and billing info",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_foreclosures",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/foreclosures",
    "description": "Scored active foreclosure leads by city \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "city": {
        "type": "string",
        "description": "Ohio city, e.g. Columbus"
      }
    },
    "required": [
      "city"
    ],
    "pathparams": []
  },
  {
    "name": "refinery_health",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/health",
    "description": "Free \u2014 service health and cache size",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_preforeclosures",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/preforeclosures",
    "description": "Pre-foreclosure leads across 19 Ohio counties \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "county": {
        "type": "string",
        "description": "Ohio county, e.g. Cuyahoga"
      },
      "city": {
        "type": "string",
        "description": "City filter"
      },
      "zip": {
        "type": "string",
        "description": "5-digit ZIP filter"
      },
      "min_emv": {
        "type": "number",
        "description": "Estimated market value floor (USD)"
      },
      "with_value": {
        "type": "string",
        "description": "\"1\" returns only records with an estimated value"
      },
      "limit": {
        "type": "integer",
        "description": "Max records (default 50, cap 200)"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_properties",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/properties",
    "description": "City-filtered scored property list \u2014 $0.03 per call",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
      "city": {
        "type": "string",
        "description": "Ohio city, e.g. Columbus (18 supported cities)"
      },
      "min_price": {
        "type": "number",
        "description": "USD price floor"
      },
      "max_price": {
        "type": "number",
        "description": "USD price ceiling"
      },
      "live": {
        "type": "string",
        "description": "\"0\" forces the cache instead of a live RealtyAPI search"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "refinery_properties_zpid",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/properties/{zpid}",
    "description": "Full scored detail for one property \u2014 $0.03 per call",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
      "zpid": {
        "type": "string",
        "description": "Zillow property id (returned as zpid by /search and /properties)"
      }
    },
    "required": [
      "zpid"
    ],
    "pathparams": [
      "zpid"
    ]
  },
  {
    "name": "refinery_properties_zpid_price_history",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/properties/{zpid}/price-history",
    "description": "Transaction price history \u2014 $0.02 per call",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
      "zpid": {
        "type": "string",
        "description": "Zillow property id"
      }
    },
    "required": [
      "zpid"
    ],
    "pathparams": [
      "zpid"
    ]
  },
  {
    "name": "refinery_properties_zpid_schools",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/properties/{zpid}/schools",
    "description": "School ratings near one property \u2014 $0.02 per call",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
      "zpid": {
        "type": "string",
        "description": "Zillow property id"
      }
    },
    "required": [
      "zpid"
    ],
    "pathparams": [
      "zpid"
    ]
  },
  {
    "name": "refinery_properties_zpid_tax_history",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/properties/{zpid}/tax-history",
    "description": "Tax assessment history \u2014 $0.02 per call",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
      "zpid": {
        "type": "string",
        "description": "Zillow property id"
      }
    },
    "required": [
      "zpid"
    ],
    "pathparams": [
      "zpid"
    ]
  },
  {
    "name": "refinery_search",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/search",
    "description": "Scored property search by location \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "q": {
        "type": "string",
        "description": "City/state or ZIP, e.g. \"Columbus OH\" or \"43215\""
      },
      "limit": {
        "type": "integer",
        "description": "Max results 1-40"
      }
    },
    "required": [
      "q"
    ],
    "pathparams": []
  },
  {
    "name": "refinery_tax_sales",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/tax-sales",
    "description": "Scored county tax-sale leads \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "city": {
        "type": "string",
        "description": "Ohio city, e.g. Columbus"
      }
    },
    "required": [
      "city"
    ],
    "pathparams": []
  },
  {
    "name": "refinery_v1_coverage",
    "origin": "https://re-data-refinery.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/coverage",
    "description": "Free \u2014 alias of /coverage",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_health",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/health",
    "description": "Free \u2014 service health and resource list",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_v1_coverage",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/coverage",
    "description": "Free \u2014 real record counts per dataset (honesty gate)",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_v1_rental_rates",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/rental/rates",
    "description": "Fetch verified daily car-rental rates per class \u2014 $0.03 per call",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
      "city": {
        "type": "string",
        "description": "City with verified rate coverage, e.g. Columbus (Columbus, OH pilot)"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_v1_truck_fuel_prices",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/truck/fuel-prices",
    "description": "Fetch weekly US average diesel prices (24 points) \u2014 $0.02 per call",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
      "weeks": {
        "type": "integer",
        "description": "Number of trailing weekly points to return (default 24, max 24)"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_v1_truck_sleep_stops",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/truck/sleep-stops",
    "description": "Fetch sleep stops for one of 2 corridors \u2014 $0.05 per call",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "from": {
        "type": "string",
        "description": "Origin city/state, e.g. \"Columbus, OH\" or \"Chicago, IL\". Loose prefix matching: \\\"Columbus\\\" matches \\\"I-70\\\" origin, \\\"Chicago\\\" matches \\\"I-80\\\" origin"
      },
      "to": {
        "type": "string",
        "description": "Destination city/state, e.g. \"St. Louis, MO\" or \"Denver, CO\""
      },
      "hos_hours": {
        "type": "number",
        "description": "Remaining hours-of-service drive window, e.g. 4.5"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "hms_get_origins",
    "origin": null,
    "method": null,
    "path": null,
    "description": "List the two HMS x402 data origins behind this MCP server (RE Data Refinery + HMS Storefront Data), their openapi.json URLs, and how x402 payment works (402 + X-PAYMENT retry, USDC on Base). Free.",
    "price": 0.0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_ev_charging",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/ev/charging",
    "description": "EV charging stations along a corridor filtered for compatible connectors: charging station name, brand, type, lat/lng, connector types (CCS/CHAdeMO/Tesla), power kW, OSM ID. Price $0.05. corridor_dist_km is the great-circle cross-track distance (km) to the Columbus->Indianapolis I-70 reference line; max_km filters on it. For dispatch and route-planner agents serving EV fleets and mobility planners.",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "from": {
        "type": "string",
        "description": "Origin city/state, e.g. \"Columbus, OH\""
      },
      "to": {
        "type": "string",
        "description": "Destination city/state, e.g. \"Indianapolis, IN\""
      },
      "max_km": {
        "type": "number",
        "description": "Maximum corridor kilometers (e.g. 200)"
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_rest_areas",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/road/rest-areas",
    "description": "Interstate rest areas, Welcome centers, and service plazas along a corridor filtered for trailer compatibility: facility name, brand, type, lat/lng, trailer_friendly flag, amenities, OSM ID. Price $0.02. corridor_dist_km reports great-circle cross-track distance to the I-70 reference line. For trucking dispatch and route-planner agents.",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
      "from": {
        "type": "string",
        "description": "Origin city/state, e.g. \"Columbus, OH\""
      },
      "to": {
        "type": "string",
        "description": "Destination city/state, e.g. \"Indianapolis, IN\""
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_park_campgrounds",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/parks/campgrounds",
    "description": "State park campgrounds and caravan sites filtered for one named state: campground name, brand, type (camp_site/caravan_site), lat/lng, state, site count, amenities, OSM ID. Price $0.03. Harvest predicate: tourism=camp_site|caravan_site in the named state, park-managed subset (name/operator references state park/forest). For travel planners and RV agents.",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
      "state": {
        "type": "string",
        "description": "Two-letter state code, e.g. \"OH\""
      }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "dc_sam_fsd",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/sam-fsd",
    "description": "HMS Data Catalog — SAM.gov FSD (Contract Opportunities) feed for government contractors, capture managers and small-biz procurement pipelines: federal bid opportunities and award notices across construction, MEP, trades and services NAICS, each row with opportunity ID, agency, office, title, posted date, response deadline, estimated value and deep link. Example: 'Fort Hood Replacement JOC, DEPT OF DEFENSE, est $11.6M, NAICS 236220'. 616 current-day records. Price $0.03.",
    "price": 0.03,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "dc_permits",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/permits",
    "description": "HMS Data Catalog — Metro building-permit lead feed from the Columbus and Cleveland open-data portals for Ohio contractors, real-estate analysts and lead-gen pipelines: MEP (mechanical, electrical, plumbing), structural, solar and demolition permits with record ID, type, filed date, contractor names, work value, address/ZIP and status. Example: '1450 OAK ST Columbus - Mechanical — Permit Issued — NEIGHBORHOOD COMFORT SYSTEM'. Supports city=|state=|limit= filters. 2,372 records. Price $0.05.",
    "price": 0.05,
    "price_qualifier": null,
    "params": {
      "city": { "type": "string", "description": "City filter: Columbus or Cleveland" },
      "state": { "type": "string", "description": "State filter: OH" },
      "limit": { "type": "integer", "description": "Max rows returned" }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "dc_edgar",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/edgar",
    "description": "HMS Data Catalog — SEC EDGAR significant-filings feed for investors, insider-watch tools and event-driven trading pipelines: 8-K material events, 10-Q quarterly reports, Form 4 insider equity moves and 13F-HR institutional allocations for top-market-cap issuers with ticker, CIK code, form type, filing date, accession number, filer display name and direct SEC archive link. Example: 'TSLA 8-K 2026-12-04 - shareholder vote results' and 'AAPL Form 4 - CEO equity award'. 5 records in the current day slice; every paid row includes a deep link to the SEC filing. Price $0.05.",
    "price": 0.05,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "dc_usaspending",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/usaspending",
    "description": "HMS Data Catalog — USAspending.gov federal contract-award feed filtered to construction/trades NAICS 238xxx for gov-con business development, procurement analysts and market-intelligence tools: award ID, recipient, awarding agency, NAICS, amount, period of performance and USAspending link. Examples: 'VA $11.6M air handling units', 'USDA boiler emergency', 'FAA prefab warehouse'. Supports naics= prefix filter. 33 records. Price $0.05.",
    "price": 0.05,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "dc_usaspending_custom",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/usaspending/custom",
    "description": "HMS Data Catalog — Custom NAICS-prefix slice of the USAspending.gov construction/trades federal-award dataset for targeted market research and bid-no-bid analysis: pass naics= to isolate exactly one trade (e.g. naics=238220 for HVAC and plumbing contractors, naics=238 for all specialty trades, naics=238160 for roofing). Returns only the matching rows with full award detail incl. recipient, awarding agency, amount and period. One slice per call. Price $0.25.",
    "price": 0.25,
    "price_qualifier": null,
    "params": {
      "naics": { "type": "string", "description": "NAICS prefix filter, e.g. 238220 for plumbing/HVAC" }
    },
    "required": ["naics"],
    "pathparams": []
  },
  {
    "name": "dc_recalls",
    "origin": "https://hms-data-catalog.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/catalog/recalls",
    "description": "HMS Data Catalog — Consumer-safety recall feed for supply-chain risk, compliance and product-QA agents: FDA drug enforcement, FDA food enforcement and NHTSA vehicle recalls in one stream with recall number, classification, product/brand, firm, report dates, status and distribution pattern. Example: 'D-0145-2027 Class II drug — THYMOSIN ALPHA-1' and '23V782000 NHTSA brake recall'. Supports source=drug|food|nhtsa. 721 records. Price $0.03.",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
      "source": { "type": "string", "description": "Source filter: drug, food, or nhtsa" }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_gta6_outliers",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/gta6-outliers",
    "description": "HMS Storefront Data -- GTA6 money content outlier scan — scored YouTube outliers ranked by viral potential (title, source URL, views, channel, duration, score, suggested angle). Refreshed daily via outlier_scan.py using FREE routes (yt-dlp JSON, nitter.net RSS, YouTube RSS). For content-scout Price $None-None.",
    "price": 0,
    "price_qualifier": null,
    "params": {},
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_text_rewrite",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/text-rewrite",
    "description": "HMS AI text utilities — rewrite/paraphrase input text via OpenRouter (cost ~$0.001–0.005 upstream). Accepts text up to 4K chars, returns rewritten version preserving meaning and tone. For content agents, SEO writers, and email-draft tools needing fast, cheap text transformation without per-seat Price $1.",
    "price": 1,
    "price_qualifier": null,
    "params": {
          "text": {
                "type": "string",
                "description": "Text to rewrite (max 4K chars)"
          },
          "mode": {
                "type": "string",
                "description": "Tone preset (default professional)"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_sentiment",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/sentiment",
    "description": "HMS AI text utilities — sentiment analysis of input text via OpenRouter (cost ~$0.001–0.005 upstream). Accepts text up to 4K chars, returns label (positive/negative/neutral) and confidence score. For review-monitoring agents, brand-trackers, and customer-feedback pipelines. Includes free Price $1.",
    "price": 1,
    "price_qualifier": null,
    "params": {
          "text": {
                "type": "string",
                "description": "Text for sentiment analysis (max 4K chars)"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_summarize",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/summarize",
    "description": "HMS AI text utilities — text summarization via OpenRouter (cost ~$0.001–0.005 upstream). Accepts text up to 8K chars, returns 3–5 sentence summary preserving key facts. For research agents, news-curation tools, and document-digest workflows. Includes free /preview sibling (3 uses/IP/day). Price $1.",
    "price": 1,
    "price_qualifier": null,
    "params": {
          "text": {
                "type": "string",
                "description": "Text to summarize (max 8K chars)"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_person_enrich",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/person-enrich",
    "description": "HMS person enrichment — look up an email via BatchData v3 reverse skip trace (cost-plus: upstream ≈$0.08/call; pass-through at $0.15). Returns matched persons with names, phones, emails, addresses and linked property where available. For lead-gen agents, CRM enrichment, and sales-prospecting Price $0.15.",
    "price": 0.15,
    "price_qualifier": null,
    "params": {
          "email": {
                "type": "string",
                "description": "Email address to enrich"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "sf_web_search",
    "origin": "https://storefront-data-hms.ares-hms.workers.dev",
    "method": "GET",
    "path": "/web-search",
    "description": "HMS web search — scrape search results via Apify/Firecrawl. Accepts a query string, returns title/URL/snippet/description per result. For research agents, content-curation tools, and fact-checking workflows. Includes free /preview sibling (3 uses/IP/day). Price $0.02.",
    "price": 0.02,
    "price_qualifier": null,
    "params": {
          "q": {
                "type": "string",
                "description": "Search query string"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "trending_v1_trending",
    "origin": "https://hms-trending.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/trending",
    "description": "HMS Trending Products -- CJ Dropshipping /ad-trends (CJ Intelligence) viral ad creatives: name, category, platform (TikTok/Facebook), ad_age_days, views, likes, comp_price, cj_pid, sku, listed_num, harvested_at. Freshness-dated daily harvest served from KV; filters: category, platform, Price $0.03.",
    "price": 0.03,
    "price_qualifier": null,
    "params": {
          "category": {
                "type": "string",
                "description": "Category fragment, e.g. Home, Women, Electronics"
          },
          "platform": {
                "type": "string",
                "description": "Platform fragment, e.g. TikTok"
          },
          "min_views": {
                "type": "integer",
                "description": "Minimum ad view count"
          },
          "limit": {
                "type": "integer",
                "description": "Rows to return (default 25, max 50)"
          }
    },
    "required": [],
    "pathparams": []
  },
  {
    "name": "trending_v1_trending_batch",
    "origin": "https://hms-trending.ares-hms.workers.dev",
    "method": "GET",
    "path": "/v1/trending/batch",
    "description": "HMS Trending Products FULL export -- every harvested CJ /ad-trends record in one call (all rows, limit max 1000). Same schema as /v1/trending with no filters required. For batch buyers building catalogs or research corpora. Price $0.5.",
    "price": 0.5,
    "price_qualifier": null,
    "params": {
          "limit": {
                "type": "integer",
                "description": "Row cap (default all, max 1000)"
          }
    },
    "required": [],
    "pathparams": []
  }
];