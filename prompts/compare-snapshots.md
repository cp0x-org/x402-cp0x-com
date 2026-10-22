# Prompt: delta between two snapshots of one facilitator

Compare facilitator **<ID>** between **<PREV_DATE>** and **<DATE>** and write
a short delta note (300–600 words, tables where useful) suitable for a report
section or a changelog entry.

## Inputs

- `data/facilitators/<DATE>/digest/<ID>.md` — if it has a "Change since
  <PREV_DATE>" section the delta is already computed; otherwise run
  `node scripts/facilitators/digest.mjs --date <DATE> --prev <PREV_DATE> --only <ID>`.
- `data/facilitators/<DATE>/normalized/<ID>.jsonl` and
  `data/facilitators/<PREV_DATE>/normalized/<ID>.jsonl` for anything else.

## Cover

1. Catalog turnover: listings then → now, added / removed / kept (and the
   kept share), hosts then → now.
2. Activity shift (if the facilitator reports it): active listings, Σ calls,
   Σ payers, listings with ≥ 21 payers, concentration (share of calls in the
   top 10 resources) then vs now.
3. Movers: top 10 hosts gaining and losing unique payers; where the previous
   top-25 resources are now (listed / gone, payers then vs now).
4. New entrants: new listings with the most payers, new hosts with the most
   listings.
5. Structural changes: networks, x402 versions, price buckets, schemes,
   `type` (http / mcp), listing-quality flags.
6. Two or three sentences of interpretation: what the turnover says about the
   facilitator's listing policy (e.g. delisting after N days without
   payment) and about demand.

Every number must come from the digest JSON or a query you ran; cite the
file for each table.
