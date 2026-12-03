# Prompt: analyse a Coinbase x402 discovery snapshot and write the report

You are writing the research report "The x402 Machine-Payments Marketplace"
for the snapshot dated **<DATE>** (previous snapshot, if any: **<PREV_DATE>**).
Work inside this repository.

## Inputs

1. `data/facilitators/<DATE>/digest/coinbase-cdp.md` — read it in full first.
   It contains: catalog shape, networks, price buckets, freshness, listing
   quality, 30-day activity (calls / unique payers / lastCalledAt), farm
   suspects, top hosts and resources by payers / calls / estimated revenue,
   keyword categories over the active segment, and — when `--prev` was given —
   a "Change since <PREV_DATE>" section (added / removed / kept listings,
   host gainers and losers, where the previous top-25 went, new leaders).
2. `data/facilitators/<DATE>/digest/coinbase-cdp.json` — the same numbers; use
   it when you need an exact figure the markdown rounds or omits.
3. `data/facilitators/<DATE>/normalized/coinbase-cdp.jsonl` — one record per
   listing (`resource, host, description, tags, serviceName, networks, priceUsd,
   calls30d, payers30d, lastCalledAt, lastUpdated, hasBazaar …`). Query it with
   a short `node -e` or `jq` one-liner whenever the digest does not answer a
   question (e.g. "how many listings have exactly one payer and at most two
   calls", "which hosts list more than 100 resources", "median description
   length of the top-100 by payers").
4. The previous report `src/reports/content/x402-bazaar-<PREV_DATE>.md` for
   structure, tone and the baseline numbers to compare against.
5. `data/facilitators/<DATE>/digest/cross.md` — only to mention how much of
   the Coinbase catalog is mirrored elsewhere; the cross-facilitator report is
   a separate prompt.

## Method you must apply

- **Popularity** = `payers30d` (unique paying wallets, trailing 30 days) as
  the primary metric, `calls30d` secondary. Say so in the methodology section.
- **Authenticity heuristics.** Flag two patterns explicitly and quantify them:
  - *wallet farming*: `payers30d ≥ 50` and `calls30d / payers30d < 1.2`
    (hundreds of "payers", one call each);
  - *keep-alive self-payment*: `payers30d = 1` and `calls30d ≤ 2`. Count how
    many listings and which hosts carry this signature. If the share of
    zero-call listings is near zero, explain the 30-day delisting rule and
    its consequence (dead listings are gone, self-paid listings remain).
  - *organic reuse*: `payers30d ≥ 3` and `calls30d / payers30d ≥ 3`; report
    how many listings and what share of all calls they carry.
- **Revenue** = `priceUsd × calls30d`. Always state it is an upper-bound
  estimate (listed price, not settled amount) and call out outliers that
  distort the total (e.g. a $1000 "upto" invoice endpoint). Give the total
  with and without such outliers.
- **Categories.** Start from the keyword categories in the digest, then read
  the top-100 resources by payers and by calls and correct the buckets by hand
  (the keyword heuristic puts a lot into "Other"). Name representative
  leaders per category by host, not by marketing name.
- **Listing copy.** Compare median description length, tag usage and
  schema presence between all listings, listings with ≥ 6 payers and
  listings with ≥ 21 payers. Say whether copy quality still separates winners
  or has become table stakes.
- **Change vs previous snapshot** (when available): catalog turnover (added /
  removed / kept and the share of kept), host turnover, what happened to the
  previous top-25 and top hosts, new entrants among the leaders, shifts in
  networks / x402 versions / price buckets / categories, and whether the
  marketplace got more or less concentrated (share of calls held by the top
  1, 10, 100 resources).
- Every number in the report must come from the digest JSON or from a query
  you ran. Do not quote numbers from memory or from the previous report as if
  they were current.

## Output

Write `src/reports/content/x402-bazaar-<DATE>.md` in English with this
structure (H1 title, then H2 sections; tables for numbers; ~1,500–2,500
words):

1. Title + snapshot line (date, source URL, total listings, number of
   paginated requests).
2. Methodology.
3. Market snapshot (table) + headline findings.
4. Where the demand is: categories (table with resources / payers / calls /
   est. revenue / leaders) and the volume-vs-money contrast.
5. Provider archetypes (update the list; add new ones you observe, e.g.
   real-world commerce, transaction execution, inference resale, agent infra,
   keep-alive carpets).
6. What makes a listing discoverable (what changed in copy practices).
7. Ranking mechanics and metric gaming (farming + keep-alive economy).
8. What changed since <PREV_DATE> (only when a previous snapshot exists).
9. Saturated vs underserved.
10. Conclusions (numbered, each one sentence or two).
11. Closing italic line describing the dataset.

Then produce the Russian variant `x402-bazaar-<DATE>.ru.md` (full translation,
same numbers, same tables; keep API field names, hosts and URLs untranslated),
and register both in `src/reports/reports.ts` (id `x402-bazaar-<DATE>`,
`date`, `defaultLang: 'en'`, EN/RU `title` + one-line `blurb`). Run
`npm run build` to make sure the bundle still compiles.
