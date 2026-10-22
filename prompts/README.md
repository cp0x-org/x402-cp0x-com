# Analysis prompts for facilitator snapshots

These prompts are written for a coding agent (Claude Code, Codex, …) working
inside this repository. They assume the snapshot pipeline has already run:

```sh
scripts/facilitators/run-all.sh <DATE> [<PREV_DATE>]
```

which leaves, per facilitator, `data/facilitators/<DATE>/digest/<id>.md` (a
20–50 KB readable digest), `digest/<id>.json` (the same numbers), and
`digest/cross.md` (overlap between facilitators). Raw and normalised dumps stay
on disk (`raw/`, `normalized/*.jsonl`) for ad-hoc queries.

| Prompt | Produces |
|---|---|
| `analyze-coinbase-snapshot.md` | The full "x402 Bazaar" report for one Coinbase snapshot, in the structure of `src/reports/content/x402-bazaar-*.md`, with a "what changed" section when a previous snapshot exists. |
| `analyze-other-facilitators.md` | The cross-facilitator section ("Beyond Coinbase") of the same report: what each non-Coinbase catalog contains, which metrics it exposes, how fresh it is, how much overlaps with Coinbase. Since October 2026 this is a section of `x402-bazaar-<DATE>.md`, not a separate report. |
| `compare-snapshots.md` | A short delta note between two dates of the same facilitator (for a changelog or a report section). |

How to use: paste the prompt, replace the `<DATE>` placeholders, let the agent
read the digests. The prompts tell the agent to verify every number it quotes
against the digest JSON or a one-off query over the JSONL, and to keep the
report's claims traceable to those files.

Reports are published by dropping the markdown into `src/reports/content/` and
registering it in `src/reports/reports.ts` (EN + RU variants).
