# x402 facilitator landscape — 2026-10-21 (updated 2026-10-22)

Every facilitator we could find, probed on 2026-10-21 for
`GET {base}/discovery/resources?limit=2&offset=0` and `/discovery/search`.
Sources for the candidate list: `../x402-api/config.yaml` (our served list),
[docs.x402.org/dev-tools/facilitators](https://docs.x402.org/dev-tools/facilitators),
[xpayllc/x402facilitators](https://github.com/xpayllc/x402facilitators) (`src/facilitators/*.ts`),
[x402-list.com/api/v1/facilitators](https://x402-list.com/api/v1/facilitators) (on-chain settlement
counts, CC-BY-4.0), and the probes themselves.

Settlement columns are 30-day on-chain figures from x402-list.com on the same day
(USDC settlements attributed to settler addresses; "a measured floor, not an ecosystem total").

## 1. Discovery works — in the registry (`scripts/facilitators/facilitators.json`)

| id | Name | Base URL | Listings | Max page | Activity metrics | Search | 30d settlements (tx / USD) | Notes |
|---|---|---|---|---|---|---|---|---|
| `coinbase-cdp` | Coinbase CDP | `https://api.cdp.coinbase.com/platform/v2/x402` | 28,428 | 1000 | `quality.{l30DaysTotalCalls,l30DaysUniquePayers,lastCalledAt}` | yes | 2,194,860 / $616,704 | Reference catalog; listings delisted after ~30 days without a settled payment. |
| `thirdweb` | ThirdWeb | `https://api.thirdweb.com/v1/payments/x402` | 39,406 | 100 | mirrored Coinbase `quality` only | no | 79 / $153 | Aggregator: `metadata.source` ∈ {coinbase 28,076, payai 7,651, dexter 1,945, goplausible 1,734}. v1 shape, no tags/serviceName. `/supported` needs `x-secret-key`, discovery does not. |
| `payai` | PayAI | `https://facilitator.payai.network` | 22,014 | 1000 | none (`lastUpdated` only) | yes | 148,086 / $10,848 | 43% Base Sepolia testnet; 48% of listings from one provider (`*.intel.rallylive.ca`); never prunes. |
| `dexter` | Dexter | `https://x402.dexter.cash` (= `facilitator.dexter.cash`) | 3,177 | 1000 | `metadata.{qualityScore,tier,verificationStatus,category}` | no | 30,525 / $1,934 | Re-crawled daily (98% `lastUpdated` ≤ 7d); 17% fail verification. |
| `goplausible` | GoPlausible (**new 2026-10-22**) | `https://facilitator.goplausible.xyz` | 2,681 | 1000 | lifetime `settleCount`, `firstSeen`, `lastSeen` per item; `discoveryInfo{input,output}` | no (404) | not tracked by x402-list | Algorand-centric (2,393 mainnet + 332 testnet listings; 76 Base, 23 Solana). Uses `resourceUrl`. Not pruned at 30 days. Previously (wrongly) believed to be reachable only through ThirdWeb's `goplausible` feed, which carries 1,734 of its 2,656 unique resources. |
| `p2flux` | P2Flux (**new 2026-10-22**) | `https://api.p2flux.com/x402` | 58 | 100 (`limit` > 100 → INVALID_REQUEST) | none | no (404) | not tracked by x402-list | Paid WordPress posts at $0.02 on 5 sites + one sports-stats API, all Base. Docs: p2flux.com/docs/agents.html ("no account, no API key"). |
| `ultravioletadao` | Ultravioleta DAO (**new**) | `https://facilitator.ultravioletadao.xyz` | 1,530 | 100 | `usage.{calls30d,uniquePayers30d}`, `health`, `curation`, `firstSeen`, `priceFreshness` | no (404) | 23,565 / $5,475 | Self-registration registry; 935 resources listed nowhere else; usage counters barely populated (83 calls/30d in total). |
| `openx402` | OpenX402 (**new**) | `https://facilitator.openx402.ai` | 47 | 1000 | none | no | 1,486 / $1,273 | 3 hosts, no descriptions; `lastUpdated` is unix seconds. |
| `openfacilitator` | OpenFacilitator | `https://pay.openfacilitator.io` | 100 | no pagination | lifetime `trustScore.{calls,lastCalled,valueProcessed}` | no | 2,558 / $18 | Legacy shape; frozen (newest `lastCalled` 2026-05-15). |

## 2. Discovery endpoint exists but needs a key or is down (`needsKeyOrDown` in the registry)

| Name | URL | Auth | Status 2026-10-21 |
|---|---|---|---|
| AurraCloud | `https://x402-facilitator.aurracloud.com` | API key in path (`/api/v1/<key>`) | DNS does not resolve; x402-list shows no settlements since 2026-01-13. |
| Questflow | `https://facilitator.questflow.ai` | Bearer token | `/discovery/resources` 302 → questflow.ai home page without a token (2026-10-22); 2 settlements/30d. |
| KAMIYO | `https://kamiyo.ai/api/v1/x402` | unknown | HTTP 503 "Service Suspended" (2026-10-22). |
| x402scan "Auto" | `https://facilitators.x402scan.com` | none | HTTP 504 `"Service Deprecated"` — shut down (2026-10-22). |
| NEAR x402 (mikedotexe) | `https://x402.mikedotexe.com` | none | Discovery works, `/supported` works, catalog empty (`total: 0`). |

## 2b. Catalog exists but is not a Bazaar `/discovery/resources`

| Name | Facilitator URL | Catalog URL | Auth | Notes (2026-10-22) |
|---|---|---|---|---|
| FluxA | `https://facilitator.fluxapay.xyz` (`/supported`, `/verify`, `/settle` answer without a key; `/discovery/resources` 404) | `https://monetize.fluxapay.xyz/api/discover?type=api&limit=500&offset=0` | none for the catalog; Wallet API (`walletapi.fluxapay.xyz`) needs a JWT | 472 items, own shape: `slug, name, description, tags, priceUsd{min,max}, source=fluxa, urls.access` (proxied via `router.fluxapay.xyz`). `search=` also returns curated external items with `source=bazaar`. No activity metrics. Largest facilitator by USD (222,968 tx / $744k on 2026-10-21) — its payments are invisible to Bazaar-based statistics. Docs: docs.fluxapay.xyz/x402/. |
| Fireblocks | per-merchant hosts (`https://<merchant>/api/payments/*`, Bearer merchant key) | `GET https://<merchant>/api/discovery/resources` (public) | none for discovery | No central catalog: discovery is served on each merchant's own host and scoped by `Host`. Nothing to poll globally. |

## 3. No discovery endpoint (settle/verify only) — ranked by 30-day settlements

| Name | Website | 30d tx | 30d USD | Last activity | Probe |
|---|---|---|---|---|---|
| Polygon Facilitator | `https://x402.polygon.technology` | 3,776,469 | $111,862 | 2026-10-20 | `/supported` 200, `/discovery/resources` 404 (2026-10-22) |
| FluxA | `https://fluxapay.xyz` | 222,968 | $744,425 | 2026-10-21 | facilitator found 2026-10-22: `facilitator.fluxapay.xyz` (`/supported` 200, no discovery) — see §2b |
| Figment | docs.figment.io/reference/x402 | 183,242 | $607 | 2026-10-16 | not probed (no public base URL) |
| Celo | `https://api.x402.celo.org` | 70,289 | $127,127 | 2026-10-21 | `/supported` 200 (USDC, USDT…), `/discovery/resources` 404 (2026-10-22) |
| three.ws | three.ws/docs/x402-distribution | 28,225 | $6,632 | 2026-10-03 | not probed |
| Primer | github.com/Primer-Systems/x402 | 5,312 | $1,406 | 2026-10-21 | not probed |
| Meridian | `https://api.mrdn.finance` | 3,472 | $115,657 | 2026-10-21 | `/supported` and `/discovery/resources` both 404 (2026-10-22) |
| Virtuals Protocol | `https://acpx.virtuals.io` | 2,787 | $28 | 2026-09-28 | 404 |
| Polymer | docs.polymerlabs.org | 2,719 | $871 | 2026-10-20 | not probed |
| Mogami | `https://facilitator.mogami.tech` | 2,296 | $5 | 2026-10-21 | 404 |
| Accrue | `https://x402.accrue.fund` | 893 | $2,231 | 2026-10-21 | not probed |
| Daydreams | `https://facilitator.daydreams.systems` | 535 | $617 | 2026-10-21 | 404 |
| X Pay | `https://x-pay.llc` | 477 | $7,811 | 2026-10-21 | 404 |
| AgentData | `https://agentdata-api.com` | 148 | $1 | 2026-10-21 | not probed |
| Heurist | `https://facilitator.heurist.xyz` | 33 | $0 | 2026-10-18 | 404 (HTML) |
| Solvador | `https://solvador.com` | 24 | $6 | 2026-10-19 | DNS fail on guessed host |
| Neuronto | `https://pay.neuronto.com` | 9 | $1 | 2026-10-11 | not probed |
| Corbits | `https://facilitator.corbits.dev` | — | — | — | DNS fail |
| 402104 | `https://x402.load.network` | — | — | — | 404 |
| CodeNut | `https://facilitator.codenut.ai` | 0 | 0 | 2026-01-27 | timeout |
| X402rs | `https://facilitator.x402.rs` | 0 | 0 | 2026-08-30 | 200 HTML (no discovery) |
| xEcho | `https://www.xechoai.xyz` | 0 | 0 | 2026-06-14 | 402 JSON error |
| AnySpend, Cascade, Apiosk, BridgeNode, Obol, AurasPay, Bitrefill, x402jobs | — | 0 | 0 | ≤ 2026-09-21 | listed on x402-list.com only |
| Fireblocks, Circle Agent Stack, Built on Stellar, FTP Canton, HPP, T54 XRPL, x402.org testnet | docs only | — | — | — | docs list them; no public discovery URL found (`api.x402.celo.org`, `facilitator.hpp.io`, `xrpl-x402.t54.ai`, `x402.org/facilitator` → 404) |

## 4. Actions taken

- `scripts/facilitators/facilitators.json`: the seven working catalogs (section 1) + the
  needs-key/down list (section 2).
- `../x402-api/config.yaml` (the list served by `GET /api/free/facilitators`): added
  **Ultravioleta DAO** and **OpenX402**. OpenFacilitator kept (still answers, frozen data).
  Nothing from section 2 added — none of them answers without a key or at all.
- 2026-10-22: **GoPlausible** and **P2Flux** added to `facilitators.json` and to `../x402-api/config.yaml`
  (nine catalogs served); downloaded into `data/facilitators/2026-10-21/` and included in the digests and the
  October report. **FluxA** recorded in §2b (own catalog, not Bazaar) and in `facilitators.json` under
  `ownCatalogNotBazaar`. x402scan Auto and KAMIYO confirmed shut down.
- Re-probe candidates next time: Polygon (largest tx count), Celo, Meridian, Questflow (with a token),
  FluxA for a Bazaar-shaped discovery; GoPlausible and P2Flux for x402-list settlement coverage.
