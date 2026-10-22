# x402 Discovery Beyond Coinbase: What the Other Facilitator Catalogs Actually Contain

**Snapshot date: 2026-10-21.** Seven facilitators with a working Bazaar discovery endpoint were downloaded in
full — Coinbase CDP, ThirdWeb, PayAI, Dexter, Ultravioleta DAO, OpenX402 and OpenFacilitator — **94,702
listings** that collapse to **50,618 unique resource URLs on 4,065 hosts**. This report is about the six
non-Coinbase catalogs: what is in them, which metrics they expose, how fresh they are, how much of them is a
mirror of Coinbase, and which of them are worth polling.

---

## 1. Method

- Every facilitator was paged through `GET {base}/discovery/resources?limit=N&offset=M` with the largest page
  size it honours (1,000 for Coinbase, PayAI, Dexter and OpenX402; 100 for ThirdWeb and Ultravioleta;
  OpenFacilitator returns a single unpaginated list of 100). Item counts were checked against
  `pagination.total`.
- The seven response shapes were normalised to one record per listing (resource URL, host, price in USD,
  CAIP-2 networks, 30-day calls and payers where reported, `lastUpdated`, listing-quality flags, and a
  facilitator-specific `extra` block). The code is in `scripts/facilitators/` of this site's repository.
- Overlap is measured two ways: exact resource-URL match and hostname match. Both understate true overlap
  slightly (the same endpoint can be listed with and without a trailing path parameter).
- On-chain settlement figures come from `x402-list.com/api/v1/facilitators` on the same day (30-day USDC
  settlements attributed to known settler addresses; published under CC BY 4.0). They are a measured floor,
  not an ecosystem total.
- Candidates without a discovery endpoint, with an endpoint that needs an API key, or that were down on the
  day are listed in `docs/facilitators-landscape.md`.

## 2. The discovery landscape

| Facilitator | Listings | Hosts | Listed nowhere else | Activity metrics | Search | Freshness (`lastUpdated`) | 30-day settlements (tx / USD) |
|---|---|---|---|---|---|---|---|
| Coinbase CDP | 28,428 | 2,711 | 341 | calls / payers / lastCalledAt, 30d | yes | 100% ≤ 30d (delisting rule) | 2,194,860 / $616,704 |
| ThirdWeb | 39,406 | 3,756 | 1,734 | only on mirrored Coinbase items | no | 10% older than 90d | 79 / $153 |
| PayAI | 22,014 | 1,282 | 9,792 | none | yes | 12% older than 90d, never pruned | 148,086 / $10,848 |
| Dexter | 3,177 | 536 | 29 | quality score, verification, tier | no | 98% ≤ 7d (daily re-crawl) | 30,525 / $1,934 |
| Ultravioleta DAO | 1,530 | 107 | 935 | usage (sparse), health probes, curation, firstSeen | no | 58% ≤ 7d | 23,565 / $5,475 |
| OpenX402 | 47 | 3 | 47 | none | no | all ≤ 3d | 1,486 / $1,273 |
| OpenFacilitator | 100 | 22 | 57 | lifetime trustScore | no | frozen since 2026-05 | 2,558 / $18 |

Two facts frame everything below. First, **ThirdWeb is not a second catalog but a mirror**: 28,076 of its
39,406 listings are Coinbase's (98.8% of the Coinbase catalog), and the rest are copies of PayAI and Dexter
plus one upstream nobody else exposes. Second, **the catalogs that are not mirrors disagree about what a
listing is**: Coinbase lists what was paid for in the last 30 days, PayAI lists everything it has ever seen
pay, Dexter re-crawls and scores a curated set daily, Ultravioleta lets providers register themselves and
probes them.

## 3. ThirdWeb: the aggregator

ThirdWeb's `metadata.source` field tells where each listing came from: `coinbase` 28,076, `payai` 7,651,
`dexter` 1,945, `goplausible` 1,734. Only the Coinbase-sourced items carry a `quality` block (28,063 of them,
with the same calls/payers/lastCalledAt values as Coinbase itself); the other 11,330 have no activity data at
all. The format is x402 v1 throughout (`maxAmountRequired` instead of `amount`), descriptions are truncated to
about 200 characters, and there are no tags, `serviceName`, Bazaar extension or input schema. The page size
is capped at 100, so a full download is 395 requests.

What ThirdWeb adds that nobody else has is the **GoPlausible** feed: 1,734 listings on 166 hosts, all paid in
USDC on **Algorand** (`algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73k…`, asset id 31566704). That is also why
ThirdWeb's network table shows 3,422 Algorand entries while Coinbase shows 892. GoPlausible has no public
discovery endpoint of its own that we could find, so ThirdWeb is the only way to see it.

Freshness is inherited from the sources: 1,881 listings have a `lastUpdated` older than 90 days (back to
2025-12-22) because PayAI never prunes. ThirdWeb's own settlement rail is tiny — 79 settlements in 30 days —
so the catalog is best read as a convenience union, not as evidence of ThirdWeb-routed demand.

**Use:** one download gives Coinbase + PayAI + Dexter + GoPlausible in a single v1 shape. Not useful for
ranking (no metrics beyond the Coinbase mirror) or for fresh copy (truncated, no tags).

## 4. PayAI: the append-only registry

PayAI is the second-largest independent catalog (22,014 listings, 60 duplicate URLs) and exposes **no activity
metrics at all** — the only time signal is `lastUpdated`. By month: 13,337 listings were updated in October,
4,281 in September, 1,600 in August, 1,125 in July, and 2,679 are older than 90 days, the oldest from October
2025. Nothing is ever removed, so the catalog is a history, not a state.

Three sources of noise dominate:

- **Testnet.** 9,500 listings (43%) accept payment only on Base Sepolia and 17 on Solana devnet. Of the 17,824
  PayAI listings that are not in Coinbase, 9,453 are Base Sepolia, 6,631 Base mainnet and 1,670 Solana.
- **One provider is half the catalog.** The `*.intel.rallylive.ca` family (`dev.`, `monitor.`, `data.`, `ip.`,
  `site.`, `library.`, `page.`, `dns.`, `email.`) holds 10,637 listings — 48% — of micro-utilities at $0.01
  (unit conversions, TLD facts, TLS checks for individual domains, air quality per city, LibriVox audiobook
  lists). 26 hosts have 100+ listings; `api.delx.ai` alone has 1,011.
- **Zero prices.** 575 listings carry an amount of 0.

The upside is listing quality: 87% have a description (median 248 characters, 6,733 over 300), 71% have tags,
67% a `serviceName`, 78% a Bazaar extension, 99% an input schema, and 92 listings are MCP tools with
`toolName`/`inputSchema`/`outputSchema`. PayAI also runs a working `/discovery/search`. Settlement is real but
small relative to the catalog: 148k settlements and ~$10.8k in 30 days (Coinbase: 2.19M and $617k).

**Use:** the best source of Solana- and testnet-side listings and of MCP-typed tools; the only non-Coinbase
catalog with semantic search. Filter out Base Sepolia and the rallylive carpet before counting anything. No
popularity signal — do not rank with it.

## 5. Dexter: the curated, scored crawl

Dexter's catalog is small (3,177 listings on 536 hosts) and the only one that is **re-crawled daily**: 2,058
listings were updated within 24 hours of the snapshot and 3,123 within a week; the 54 older ones are the
storefront clones. All listings are x402 v2 and 42% accept several networks — Dexter's accepts arrays are
the widest in the set, with Base 3,023, Solana 1,464, Polygon 568, Arbitrum 495, Monad 481, Avalanche 427,
Optimism 412, Algorand 274, Sei 260, Celo 257 and **Stellar 252** (no other catalog lists Stellar).

Instead of usage, Dexter publishes an editorial layer in `metadata`:

- `qualityScore` 0–100 (median 88; 1,476 listings ≥ 90, 313 between 50 and 70);
- `verificationStatus`: 2,595 `pass`, 547 `fail` (17%), 31 `inconclusive` — and 117 of the failing ones are
  simultaneously listed on Coinbase, which is a useful cross-check for dead endpoints that still get keep-alive
  payments;
- `tier` (3,173 `verified`, 4 `own`) and a nine-value `category` (Data 906, Analytics 717, AI 593, Tools 460,
  DeFi 122, Trading 113, Infrastructure 97, Social 93, Other 61);
- a rewritten one-line description (`displayName` + "Returns…/Fetches…", median 66 characters) — Dexter
  normalises provider copy rather than echoing it, so it is useless for studying listing prose and good for
  reading quickly.

1,203 of Dexter's listings (38%) are also on Coinbase; 1,974 are not — but only 29 resources and 2 hosts
exist on Dexter alone, because ThirdWeb mirrors it. Largest hosts: `www.apinow.fun` 487, `agent402.tools`
254, `api.x402gle.com` 137, `payai.agentstools.dev` 125. 54 listings are priced at $10 or more, almost all
`*.x402.fi` gift-card storefronts at $100. No search endpoint. Settlement: 30.5k settlements, ~$1.9k.

**Use:** the only catalog with an independent quality/verification opinion and a category taxonomy; a daily
"is it alive" signal; the only Stellar listings. Too small to measure demand.

## 6. Ultravioleta DAO: the self-registered registry with telemetry

Ultravioleta is new to our list and structurally different: all 1,530 listings are `source: self_registered`
(providers submit themselves), and the facilitator then **probes** them. Every listing carries:

- `health`: `status` (all 1,530 `alive`), the HTTP status the probe got (1,526 answered 402, i.e. the 402
  handshake works), latency (median 2,040 ms, p90 3,043 ms), uptime in basis points, probe count, and an
  `ownership` attestation (13 `origin-attested`, 1,512 `unattested`);
- `curation.tier` (1,510 `verified`, 20 `first_party`) and `priceFreshness` (1,438 `fresh`, 88 `conflict` —
  the listed price disagrees with what the probe saw);
- `firstSeen`: 1,055 of the 1,530 listings were first seen in October, 880 within the last week — the
  registry is growing fast from a small base;
- `kind`: 1,323 `api`, 207 `content` (paid articles — `tenjin.blog` alone lists 209 of them at $0.10–0.25);
- `categories` with a `categorySource` (823 declared by the provider, 347 inferred), and `usage` with 30-day
  calls and unique payers.

The usage counters are the disappointment: 74 listings have any call in 30 days, 83 calls in total, and the
best host (`squeezeos-api.onrender.com`) has 47 calls across 53 listings. Meanwhile x402-list.com attributes
23,565 on-chain settlements (~$5.5k) to Ultravioleta's settler addresses in the same window — so either the
counters only count payments that passed through discovery, or the registry is simply too young for its
listed resources to be the ones being paid. Either way, `usage` is not yet a demand signal.

Coverage is distinctive: 935 of the 1,530 resources exist nowhere else (41 hosts unique to it), only 175 are on
Coinbase, and 47% accept several networks (Base 1,494, Polygon 643, Arbitrum 622, Avalanche 408, Optimism 408,
Solana 282, Monad 198). Listing copy is strong (98% described, median 226 characters, 60% tagged, 82% with a
Bazaar extension). The largest hosts are agent-tooling vendors (`x402broker.com` 269, `agentdiet.dev` 268,
`api.agentstools.dev` 106) — the same "agent infrastructure" archetype the Coinbase report singles out, listed
here before it has traffic.

**Use:** the only catalog with health/latency probes, ownership attestation and first-seen dates, and the best
window on brand-new providers. Not a demand signal yet.

## 7. OpenX402 and OpenFacilitator: negligible and frozen

**OpenX402** (new) lists 47 resources from 3 hosts, 45 of them one Cloudflare-hosted utility API
(`nano.stacknodehost.com`: SEO reports, screenshots, trends, SERP), all on Base, without descriptions, with
`lastUpdated` as a unix timestamp. Settlement 1,486 / ~$1.3k. Nothing to analyse.

**OpenFacilitator** still answers in its legacy shape (`{success, resources[], cachedAt, ttlSeconds}`, 100
items, no pagination, `url`/`name`/`paymentRequirements`/`trustScore`) and is effectively frozen: the newest
`lastCalled` is 2026-05-15, 74 listings were last called more than 90 days ago and 26 never. Its lifetime
counters (42,232 calls) are dominated by the facilitator's own two stats endpoints (22,400 + 17,453); amounts
are all zero, so prices are not exposed. 74 of its 100 listings are Solana — historically its niche. Settlement
2,558 / $18. Keep it for completeness; it contributes 57 resources nobody else lists, all stale.

## 8. Overlap and the shape of the union

| | Coinbase | Dexter | OpenFac. | OpenX402 | PayAI | ThirdWeb | Ultravioleta |
|---|---|---|---|---|---|---|---|
| **Coinbase** | 28,428 | 1,203 | 9 | 0 | 4,190 | 28,076 | 175 |
| **Dexter** | 1,203 | 3,177 | 7 | 0 | 620 | 3,137 | 5 |
| **PayAI** | 4,190 | 620 | 30 | 0 | 21,954 | 12,162 | 452 |
| **ThirdWeb** | 28,076 | 3,137 | 43 | 0 | 12,162 | 39,406 | 595 |
| **Ultravioleta** | 175 | 5 | 2 | 0 | 452 | 595 | 1,530 |

Exact resource-URL matches. The union is 50,618 resources on 4,065 hosts. Coinbase + ThirdWeb already cover
39,758 of them; PayAI adds 9,792 that nobody else has (mostly testnet and the rallylive carpet); Ultravioleta
adds 935; Dexter, OpenX402 and OpenFacilitator add 133 together. Only 15 hosts appear on Ultravioleta and
Coinbase at the same time — the two registries are nearly disjoint populations of providers.

Hosts present on five of the seven catalogs — `api.agentstools.dev`, `api.xona-agent.com`,
`x402-bazaar-rank.x402-bazaar-rank-worker.workers.dev`, `x402factory.ai` — are tooling vendors that register
everywhere by design. The 36 hosts on four catalogs include the familiar Coinbase leaders (`stableenrich.dev`,
`api.nansen.ai`, `agent402.tools`, `x402.twit.sh`, `stabletravel.dev`): being listed on Dexter and PayAI as
well as Coinbase costs nothing once the 402 response carries discovery metadata, so multi-listing is a
property of the protocol, not a sign of traction.

## 9. Catalog size versus settlement

Listing counts and money move independently. On the same day x402-list.com attributed these 30-day
settlements to facilitator addresses:

| Facilitator | Discovery catalog | 30d settlements | 30d USD |
|---|---|---|---|
| Polygon Facilitator | none | 3,776,469 | $111,862 |
| Coinbase CDP | 28,428 | 2,194,860 | $616,704 |
| FluxA | none | 222,968 | $744,425 |
| Figment | none | 183,242 | $607 |
| PayAI | 22,014 | 148,086 | $10,848 |
| Celo | none | 70,289 | $127,127 |
| Dexter | 3,177 | 30,525 | $1,934 |
| Ultravioleta DAO | 1,530 | 23,565 | $5,475 |
| Meridian | none | 3,472 | $115,657 |
| OpenFacilitator | 100 | 2,558 | $18 |
| OpenX402 | 47 | 1,486 | $1,273 |
| ThirdWeb | 39,406 | 79 | $153 |

The seven discoverable facilitators account for about 36% of measured settlements and about 36% of settled
USD. The largest facilitator by transaction count (Polygon, 3.8M) and the largest by dollars (FluxA, $744k)
expose no catalog at all, and neither do Celo and Meridian with six-figure monthly volumes. A discovery-based
view of the x402 economy therefore sees Coinbase well, sees PayAI/Dexter/Ultravioleta dimly, and does not see
roughly two thirds of the payments. Conversely ThirdWeb has the largest catalog and 79 settlements.

## 10. What is usable for statistics

| Signal | Where it is trustworthy | Where it is not |
|---|---|---|
| Demand (calls, unique payers, last-called) | Coinbase only (with the farming / keep-alive caveats of the Coinbase report); ThirdWeb repeats it | PayAI, Dexter, OpenX402 (absent); Ultravioleta (`usage` nearly empty); OpenFacilitator (lifetime, frozen) |
| Freshness / liveness | Dexter (`lastUpdated` daily, `verificationStatus`); Ultravioleta (`health`, `firstSeen`); Coinbase (30-day rule) | PayAI and ThirdWeb (`lastUpdated` is write time, nothing is pruned) |
| Quality opinion | Dexter (`qualityScore`, categories); Ultravioleta (`curation`, `priceFreshness`, ownership) | everyone else |
| Provider copy for semantic analysis | Coinbase, PayAI, Ultravioleta (full descriptions, tags, schemas) | Dexter (rewritten), ThirdWeb (truncated), OpenX402 (none) |
| Network coverage | union of all — Stellar only on Dexter, Algorand mostly via ThirdWeb/GoPlausible, Solana depth on PayAI | — |
| Search | Coinbase, PayAI | others return 404 |

A practical polling plan: Coinbase monthly for demand and churn; Dexter and Ultravioleta weekly for liveness,
new providers and quality flags; PayAI monthly for Solana/testnet/MCP coverage with testnet filtered out;
ThirdWeb only when GoPlausible/Algorand matters; OpenX402 and OpenFacilitator quarterly or dropped.

## 11. Conclusions

1. There is one demand-bearing catalog (Coinbase), one mirror of it plus three other feeds (ThirdWeb), one
   append-only history with search (PayAI), one daily-scored curated crawl (Dexter), one self-registered
   registry with probes (Ultravioleta), and two catalogs that do not matter (OpenX402, OpenFacilitator).
2. De-duplicated, the discoverable x402 universe is 50,618 resources on 4,065 hosts; Coinbase holds 56% of
   the resources and ThirdWeb's copy of it makes the raw total look nearly twice as large as it is.
3. Only Coinbase (and its mirror) publishes usage; every other catalog's "activity" is either absent, a
   write timestamp, an editorial score, or a probe result. Cross-facilitator demand statistics are not possible
   from discovery data today.
4. The catalogs are complementary on liveness and quality: Dexter's daily verification and Ultravioleta's
   health probes are the only independent checks on whether a Coinbase listing still answers.
5. PayAI's catalog is 43% testnet and 48% one provider's micro-utilities; raw PayAI counts overstate the
   Solana/Base ecosystem several-fold.
6. Discovery covers about a third of measured x402 settlements; the largest facilitators by volume (Polygon,
   FluxA, Celo, Meridian) have no catalog, so any "size of the x402 market" estimate from Bazaar data is a
   lower bound.
7. Ultravioleta DAO and OpenX402 were added to the facilitator list of this site; AurraCloud, Questflow,
   KAMIYO and the x402scan proxy were not, because they need a key or were down on the day.

---

*Dataset: full discovery catalogs of seven facilitators retrieved 2026-10-21 (94,702 listings, 50,618 unique
resource URLs), normalised with `scripts/facilitators/`; overlap by exact URL and hostname; settlement counts
from x402-list.com (CC BY 4.0) on the same day. Digests in `data/facilitators/2026-10-21/digest/`, facilitator
inventory in `docs/facilitators-landscape.md`.*
