#!/usr/bin/env node
// Downloads the full discovery catalog of every facilitator in facilitators.json.
//
//   node scripts/facilitators/download.mjs [--date YYYY-MM-DD] [--only id,id] [--limit N] [--force]
//
// Output: data/facilitators/<date>/raw/<id>.json
//   { fetchedAt, facilitator: {id,name,url}, total, pages, items: [...] }
// Items are stored exactly as the facilitator returned them (no normalisation —
// see normalize.mjs). Already-downloaded files are skipped unless --force.
// Zero dependencies: Node >= 18 (global fetch).

import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');

const args = parseArgs(process.argv.slice(2));
const date = args.date ?? new Date().toISOString().slice(0, 10);
const only = args.only ? new Set(args.only.split(',').map((s) => s.trim())) : null;
const debugLimit = args.limit ? Number(args.limit) : null;
const force = Boolean(args.force);

const registry = JSON.parse(await readFile(path.join(here, 'facilitators.json'), 'utf8'));
const outDir = path.join(root, 'data', 'facilitators', date, 'raw');
await mkdir(outDir, { recursive: true });

let failures = 0;
for (const f of registry.facilitators) {
  if (only && !only.has(f.id)) continue;
  const outFile = path.join(outDir, `${f.id}.json`);
  if (!force && (await exists(outFile))) {
    console.log(`[${f.id}] exists, skip (use --force to re-download)`);
    continue;
  }
  const started = Date.now();
  try {
    const result = await downloadFacilitator(f);
    await writeFile(outFile, JSON.stringify(result));
    const secs = ((Date.now() - started) / 1000).toFixed(1);
    console.log(`[${f.id}] ${result.items.length} items (reported total ${result.total ?? 'n/a'}) in ${result.pages} page(s), ${secs}s → ${path.relative(root, outFile)}`);
    if (result.total != null && result.items.length !== result.total && !debugLimit) {
      console.warn(`[${f.id}] WARNING: item count ${result.items.length} != reported total ${result.total}`);
    }
  } catch (err) {
    failures++;
    console.error(`[${f.id}] FAILED: ${err.message}`);
  }
}
process.exit(failures ? 1 : 0);

async function downloadFacilitator(f) {
  const fetchedAt = new Date().toISOString();
  const itemsKey = f.itemsKey ?? 'items';
  const base = `${f.url.replace(/\/+$/, '')}/discovery/resources`;

  if (f.pagination === 'none') {
    const body = await fetchJson(`${base}?limit=${f.pageSize}&offset=0`);
    const items = Array.isArray(body[itemsKey]) ? body[itemsKey] : [];
    return { fetchedAt, facilitator: pick(f), total: items.length, pages: 1, items, extra: omit(body, itemsKey) };
  }

  // First page tells us the real page size the server honours and the total.
  const first = await fetchJson(`${base}?limit=${f.pageSize}&offset=0`);
  const firstItems = Array.isArray(first[itemsKey]) ? first[itemsKey] : [];
  const pageSize = Number(first.pagination?.limit) || firstItems.length || f.pageSize;
  const total = Number.isFinite(Number(first.pagination?.total)) ? Number(first.pagination.total) : null;
  const target = debugLimit ? Math.min(debugLimit, total ?? debugLimit) : total;

  const items = [...firstItems];
  let pages = 1;
  if (target != null && items.length < target && firstItems.length > 0) {
    const offsets = [];
    for (let off = pageSize; off < target; off += pageSize) offsets.push(off);
    const concurrency = f.concurrency ?? 3;
    const results = new Array(offsets.length);
    let next = 0;
    async function worker() {
      while (next < offsets.length) {
        const i = next++;
        const off = offsets[i];
        const body = await fetchJson(`${base}?limit=${pageSize}&offset=${off}`);
        results[i] = Array.isArray(body[itemsKey]) ? body[itemsKey] : [];
        pages++;
        if (pages % 25 === 0) process.stderr.write(`[${f.id}] ${pages}/${offsets.length + 1} pages\n`);
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, offsets.length) }, worker));
    for (const r of results) items.push(...r);
  } else if (target == null) {
    // No total reported: walk until a short page.
    let off = pageSize;
    while (true) {
      const body = await fetchJson(`${base}?limit=${pageSize}&offset=${off}`);
      const page = Array.isArray(body[itemsKey]) ? body[itemsKey] : [];
      pages++;
      items.push(...page);
      if (page.length < pageSize) break;
      off += pageSize;
    }
  }
  return { fetchedAt, facilitator: pick(f), total, pages, pageSize, items: debugLimit ? items.slice(0, debugLimit) : items };
}

async function fetchJson(url, attempt = 1) {
  const MAX = 5;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(60_000) });
    if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
    if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { fatal: true });
    return await res.json();
  } catch (err) {
    if (err.fatal || attempt >= MAX) throw new Error(`${url}: ${err.message}`);
    const delay = 500 * 2 ** attempt;
    process.stderr.write(`retry ${attempt}/${MAX} in ${delay}ms: ${url} (${err.message})\n`);
    await new Promise((r) => setTimeout(r, delay));
    return fetchJson(url, attempt + 1);
  }
}

function pick(f) {
  return { id: f.id, name: f.name, url: f.url };
}
function omit(obj, key) {
  const { [key]: _, ...rest } = obj;
  return rest;
}
async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}
function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) { out[key] = next; i++; } else out[key] = true;
  }
  return out;
}
