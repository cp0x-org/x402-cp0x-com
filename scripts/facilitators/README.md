# Facilitator discovery snapshots

Zero-dependency Node scripts that download every x402 facilitator's Bazaar
discovery catalog, normalise the seven different response shapes into one
schema and build digests small enough to hand to an LLM.

```
scripts/facilitators/run-all.sh 2026-10-21 2026-07-08   # everything, with delta vs July
node scripts/facilitators/download.mjs --date 2026-10-21 --only coinbase-cdp,payai
node scripts/facilitators/normalize.mjs --date 2026-10-21
node scripts/facilitators/digest.mjs --date 2026-10-21 --prev 2026-07-08
```

| File | Role |
|---|---|
| `facilitators.json` | Registry: id, base URL, page size, pagination style, search support, auth, plus the ones that need a key or are down. |
| `download.mjs` | Paginated download with retries and `pagination.total` check → `data/facilitators/<date>/raw/<id>.json` (gitignored, 100 KB – 100 MB each). |
| `normalize.mjs` | Per-facilitator adapters → `normalized/<id>.jsonl` (gitignored). One record per listing: resource, host, price in USD, network (CAIP-2), 30-day calls/payers where the facilitator reports them, `lastUpdated`, listing-quality flags, facilitator-specific `extra`. |
| `digest.mjs` | `digest/<id>.md|json` per facilitator + `digest/cross.md|json` overlap matrix. Committed: these are what the analysis prompts read. |

A previous snapshot that was downloaded by hand (only `{items:[…]}`) can be
dropped into `data/facilitators/<date>/raw/<id>.json` and normalised the same
way; that is how the 2026-07-08 Coinbase dump is wired in (symlink to
`../x402-api/data/bazaar_raw_2026-07-08.json`).

Analysis prompts live in `prompts/`. Facilitator landscape (who has discovery,
who needs a key, who is dead): `docs/facilitators-landscape.md`.
