# Prompt: analyse the non-Coinbase facilitator catalogs and write the report

You are writing the report "x402 discovery beyond Coinbase" for the snapshot
dated **<DATE>**. Work inside this repository.

## Inputs

- `data/facilitators/<DATE>/digest/cross.md` — union size, per-facilitator
  unique resources / hosts, resource and host overlap matrices, hosts listed
  on 3+ facilitators. Read it first.
- One digest per facilitator: `data/facilitators/<DATE>/digest/<id>.md`
  for every id in `scripts/facilitators/facilitators.json` except
  `coinbase-cdp` (read the Coinbase digest only for comparison numbers).
  The digests differ by what the facilitator exposes:
  - `thirdweb` — aggregator; `source` distribution tells which upstream
    catalogs it mirrors; only mirrored Coinbase items carry quality metrics.
  - `payai` — no activity metrics, only `lastUpdated`; large testnet share.
  - `dexter` — `qualityScore`, `tier`, `verificationStatus`, categories.
  - `ultravioletadao` — `usage`, `health` probes, `curation`, `firstSeen`,
    `priceFreshness`, self-registration.
  - `openx402`, `openfacilitator` — tiny / legacy catalogs.
- `scripts/facilitators/facilitators.json` and `docs/facilitators-landscape.md`
  for base URLs, page sizes, which facilitators need an API key or are down,
  and the facilitators that have no discovery endpoint at all.
- Optional external reality check: `https://x402-list.com/api/v1/facilitators`
  (CC-BY-4.0, on-chain settlement counts per facilitator). Use it to contrast
  "catalog size" with "settlement volume" and attribute it.
- `normalized/<id>.jsonl` for any question the digests do not answer (e.g.
  "how many PayAI-only resources are on Base Sepolia", "how many Dexter
  listings that fail verification are also listed on Coinbase").

## Questions the report must answer

1. **Coverage.** How many unique resources and hosts exist across all
   catalogs, how much of that is Coinbase, what each other catalog adds that
   no one else has, and which hosts are everywhere.
2. **What signal each catalog actually carries.** For every facilitator: does
   it report usage (calls / payers), freshness (`lastUpdated`, re-crawl
   cadence), quality / verification, health probes, categories, schemas?
   Which of these are usable for statistics and which are decorative?
3. **Freshness.** Age distribution of `lastUpdated` per catalog; whether stale
   listings are ever removed; the oldest and newest entries.
4. **Noise.** Testnet listings, duplicate URLs, single-provider carpets
   (hosts with hundreds of listings), zero-priced listings, gift-card
   storefront clones. Quantify per catalog.
5. **Aggregators vs originators.** Which catalogs are mirrors (ThirdWeb) and
   what they add (e.g. an upstream not reachable directly); which are
   independent registries (Ultravioleta self-registration, PayAI).
6. **Catalog size vs real settlement.** Contrast listing counts with on-chain
   settlement counts/volumes where a source exists, and name the large
   facilitators (by settlement) that expose no discovery at all.
7. **Recommendation.** Which catalogs are worth polling for the facilitators
   page and for future reports, with what cadence, and what to ignore.

## Output

Write `src/reports/content/x402-facilitators-<DATE>.md` (English, H1 title,
H2 sections, tables, ~1,200–2,000 words):

1. Title + snapshot line (date, facilitators polled, union size).
2. Method (which endpoints, page sizes, how overlap was computed: exact
   resource-URL match and hostname match).
3. The discovery landscape (table: facilitator, listings, hosts, unique
   resources, activity metrics?, search?, re-crawl freshness, notes).
4. One section per facilitator with what is in it and what it is good for.
5. Overlap and the shape of the union.
6. Catalog size vs settlement volume.
7. What is usable for statistics (and what is not).
8. Conclusions.
9. Closing italic dataset line.

Then the Russian variant `x402-facilitators-<DATE>.ru.md`, registration in
`src/reports/reports.ts`, and `npm run build`.
