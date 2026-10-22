#!/usr/bin/env bash
# Download → normalize → digest for every facilitator in facilitators.json.
#
#   scripts/facilitators/run-all.sh [DATE] [PREV_DATE]
#
# DATE defaults to today (UTC). PREV_DATE (optional) adds a "what changed"
# section to the digests of facilitators that have a snapshot under that date.
# Re-running the same DATE skips already-downloaded raw files.
set -euo pipefail
cd "$(dirname "$0")/../.."

DATE="${1:-$(date -u +%F)}"
PREV="${2:-}"

node scripts/facilitators/download.mjs --date "$DATE"
node scripts/facilitators/normalize.mjs --date "$DATE"
if [ -n "$PREV" ]; then
  node scripts/facilitators/digest.mjs --date "$DATE" --prev "$PREV"
else
  node scripts/facilitators/digest.mjs --date "$DATE"
fi

echo
echo "Digests: data/facilitators/$DATE/digest/"
ls -1 "data/facilitators/$DATE/digest/"
