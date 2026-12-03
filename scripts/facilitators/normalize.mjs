#!/usr/bin/env node
// Normalises the raw discovery dumps of every facilitator into one flat schema,
// one JSON object per line:
//
//   node scripts/facilitators/normalize.mjs [--date YYYY-MM-DD] [--only id,id]
//
// Input:  data/facilitators/<date>/raw/<id>.json      (from download.mjs)
// Output: data/facilitators/<date>/normalized/<id>.jsonl
//
// Facilitators disagree on field names (resource vs url, amount vs
// maxAmountRequired, quality vs trustScore vs usage, ISO vs unix timestamps…).
// Everything that lines up is mapped onto the common fields below; facilitator-
// specific signals that have no common equivalent are kept under `extra`.
//
// Common record:
//   facilitator, source, resource, host, method, type, x402Version,
//   description, descriptionLength, serviceName, tags[], category,
//   networks[], network, scheme, asset, assetSymbol, amountRaw, priceUsd, payTo,
//   lastUpdated (ISO|null), calls30d, payers30d, lastCalledAt (ISO|null),
//   callsTotal, hasBazaar, hasInputSchema, extra{}

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const args = parseArgs(process.argv.slice(2));
const date = args.date ?? new Date().toISOString().slice(0, 10);
const only = args.only ? new Set(args.only.split(',').map((s) => s.trim())) : null;

const rawDir = path.join(root, 'data', 'facilitators', date, 'raw');
const outDir = path.join(root, 'data', 'facilitators', date, 'normalized');
await mkdir(outDir, { recursive: true });

async function main() {
const files = (await readdir(rawDir)).filter((f) => f.endsWith('.json'));
for (const file of files) {
  const id = file.replace(/\.json$/, '');
  if (only && !only.has(id)) continue;
  const raw = JSON.parse(await readFile(path.join(rawDir, file), 'utf8'));
  const items = Array.isArray(raw) ? raw : raw.items ?? raw.resources ?? [];
  const adapter = ADAPTERS[id] ?? genericAdapter;
  const lines = [];
  let dropped = 0;
  for (const it of items) {
    const rec = adapter(it, id);
    if (!rec || !rec.resource) { dropped++; continue; }
    lines.push(JSON.stringify(rec));
  }
  await writeFile(path.join(outDir, `${id}.jsonl`), lines.join('\n') + (lines.length ? '\n' : ''));
  console.log(`[${id}] ${lines.length} records${dropped ? `, ${dropped} dropped (no resource url)` : ''} → ${path.relative(root, path.join(outDir, `${id}.jsonl`))}`);
}
}

// ---------------------------------------------------------------------------
// Adapters
// ---------------------------------------------------------------------------

const ADAPTERS = {
  'coinbase-cdp': (it, fac) => {
    const base = baseRecord(it, fac, it.resource);
    const q = it.quality ?? {};
    return {
      ...base,
      calls30d: num(q.l30DaysTotalCalls),
      payers30d: num(q.l30DaysUniquePayers),
      lastCalledAt: iso(q.lastCalledAt),
      extra: { iconUrl: str(it.iconUrl) },
    };
  },
  thirdweb: (it, fac) => {
    const md = it.metadata ?? {};
    const base = baseRecord(it, fac, it.resource, { description: md.description });
    const q = md.quality ?? {};
    return {
      ...base,
      source: str(md.source) ?? 'thirdweb',
      calls30d: num(q.l30DaysTotalCalls),
      payers30d: num(q.l30DaysUniquePayers),
      lastCalledAt: iso(q.lastCalledAt),
      extra: {},
    };
  },
  payai: (it, fac) => {
    const base = baseRecord(it, fac, it.resource);
    return {
      ...base,
      hasInputSchema: Boolean(it.inputSchema) || base.hasInputSchema,
      extra: { toolName: str(it.toolName), iconUrl: str(it.iconUrl), mimeType: str(it.mimeType) },
    };
  },
  dexter: (it, fac) => {
    const md = it.metadata ?? {};
    const base = baseRecord(it, fac, it.resource, { serviceName: md.displayName, category: md.category });
    return {
      ...base,
      hasInputSchema: Boolean(md.input) || base.hasInputSchema,
      extra: {
        qualityScore: num(md.qualityScore),
        tier: str(md.tier),
        verificationStatus: str(md.verificationStatus),
      },
    };
  },
  ultravioletadao: (it, fac) => {
    const md = it.metadata ?? {};
    const base = baseRecord(it, fac, it.url ?? it.resource, {
      serviceName: md.provider,
      tags: md.tags,
      category: Array.isArray(it.categories) && it.categories.length ? it.categories.join(',') : md.category,
    });
    const usage = it.usage ?? {};
    const health = it.health ?? {};
    const curation = it.curation ?? {};
    return {
      ...base,
      source: str(it.source),
      calls30d: num(usage.calls30d),
      payers30d: num(usage.uniquePayers30d),
      hasInputSchema: it.hasInputSchema === true || base.hasInputSchema,
      extra: {
        kind: str(it.kind),
        healthStatus: str(health.status),
        httpStatus: num(health.httpStatus),
        latencyMs: num(health.latencyMs),
        uptimeBps: num(health.uptimeBps),
        ownership: str(health.ownership),
        curationTier: str(curation.tier),
        firstParty: curation.firstParty === true,
        firstSeen: iso(it.firstSeen),
        priceFreshness: str(it.priceFreshness),
        categorySource: str(it.categorySource),
      },
    };
  },
  openx402: (it, fac) => ({ ...baseRecord(it, fac, it.resource), extra: {} }),
  goplausible: (it, fac) => {
    const base = baseRecord(it, fac, it.resourceUrl ?? it.resource);
    const di = it.discoveryInfo ?? {};
    return {
      ...base,
      method: base.method ?? str(di.input?.method) ?? null,
      type: base.type ?? str(di.input?.type) ?? null,
      lastUpdated: iso(it.lastSeen) ?? base.lastUpdated,
      callsTotal: num(it.settleCount),
      lastCalledAt: iso(it.lastSeen),
      hasInputSchema: Boolean(di.input) || base.hasInputSchema,
      extra: { merchantId: str(it.merchantId), firstSeen: iso(it.firstSeen), lastSeen: iso(it.lastSeen), mimeType: str(it.mimeType), hasOutputExample: Boolean(di.output?.example) },
    };
  },
  p2flux: (it, fac) => {
    const md = it.metadata ?? {};
    const base = baseRecord(it, fac, it.resource, { serviceName: md.siteName, description: md.title });
    return { ...base, extra: { site: str(md.site), title: str(md.title) } };
  },
  openfacilitator: (it, fac) => {
    const pr = it.paymentRequirements ?? {};
    const ts = it.trustScore ?? {};
    const accept = { scheme: pr.scheme, network: pr.network, asset: pr.asset, amount: pr.amount };
    const base = baseRecord({ ...it, accepts: [accept] }, fac, it.url, { serviceName: it.name });
    return {
      ...base,
      callsTotal: num(ts.calls),
      lastCalledAt: usDate(ts.lastCalled),
      extra: {
        successRate: num(ts.successRate),
        valueProcessed: str(ts.valueProcessed),
        x402jobsUrl: str(it.x402jobsUrl),
      },
    };
  },
};

function genericAdapter(it, fac) {
  return { ...baseRecord(it, fac, it.resource ?? it.url), extra: {} };
}

/** Fields every facilitator shares (modulo naming), computed from one raw item. */
function baseRecord(it, facilitator, resource, overrides = {}) {
  resource = str(resource);
  const accepts = Array.isArray(it.accepts) ? it.accepts.filter(isRecord) : [];
  const primary = accepts[0] ?? {};
  const networks = uniq(accepts.map((a) => normalizeNetwork(a.network)).filter(Boolean));
  const { amountRaw, priceUsd, assetSymbol } = parsePrice(primary);
  const bazaar = it.extensions?.bazaar;
  const description = str(overrides.description) ?? str(it.description) ?? str(it.metadata?.description) ?? null;
  const tags = Array.isArray(overrides.tags) ? overrides.tags : Array.isArray(it.tags) ? it.tags : [];
  return {
    facilitator,
    source: facilitator,
    resource,
    host: hostOf(resource),
    method: str(it.method) ?? str(bazaar?.info?.input?.method) ?? null,
    type: str(it.type) ?? null,
    x402Version: num(Number(it.x402Version)),
    description,
    descriptionLength: description ? description.length : 0,
    serviceName: str(overrides.serviceName) ?? str(it.serviceName) ?? str(it.metadata?.serviceName) ?? null,
    tags: tags.filter((t) => typeof t === 'string'),
    category: str(overrides.category) ?? null,
    networks,
    network: networks[0] ?? null,
    scheme: str(primary.scheme) ?? null,
    asset: str(primary.asset) ?? null,
    assetSymbol,
    amountRaw,
    priceUsd,
    payTo: str(primary.payTo) ?? null,
    lastUpdated: iso(it.lastUpdated),
    calls30d: null,
    payers30d: null,
    lastCalledAt: null,
    callsTotal: null,
    hasBazaar: Boolean(bazaar),
    hasInputSchema: Boolean(bazaar?.schema) || Boolean(bazaar?.info?.input),
  };
}

// ---------------------------------------------------------------------------
// Price / network helpers
// ---------------------------------------------------------------------------

// Known stablecoin contracts → decimals. Anything else falls back to the
// `extra.decimals` hint, then to "6 if the token name looks like USD".
const USD_ASSETS = {
  '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913': 6, // USDC Base
  '0x036cbd53842c5426634e7929541ec2318f3dcf7e': 6, // USDC Base Sepolia
  '0x3c499c542cef5e3811e1192ce70d8cc03d5c3359': 6, // USDC Polygon
  '0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582': 6, // USDC Polygon Amoy
  '0xb97ef9ef8734c71904d8002f8b6bc66dd9c48a6e': 6, // USDC Avalanche
  '0x5425890298aed601595a70ab815c96711a31bc65': 6, // USDC Avalanche Fuji
  '0xaf88d065e77c8cc2239327c5edb3a432268e5831': 6, // USDC Arbitrum
  '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48': 6, // USDC Ethereum
  '0x0b2c639c533813f4aa9d7837caf62653d097ff85': 6, // USDC Optimism
  '0x79a02482a880bce3f13e09da970dc34db4cd24d1': 6, // USDC.e Celo
  '0xceba9300f2b948710d2653dd7b07f33a8b32118c': 6, // USDC Celo
  '0x3894085ef7ff0f0aedf52e2a2704928d1ec074f1': 6, // USDC Sei
  '0x078d782b760474a361dda0af3839290b0ef57ad6': 6, // USDC Unichain
  '0x4200000000000000000000000000000000000006': null, // WETH – not USD
  epjfwdd5aufqssqem2qn1xzybapc8g4weggkzwytdt1v: 6, // USDC Solana
  '4zmmc9srt5ri5x14gagxhahii3gnpaeerypjgzjdncdu': 6, // USDC Solana devnet
  '31566704': 6, // USDC Algorand (ASA id)
  '10458941': 6, // USDC Algorand testnet (ASA id)
  '0x3600000000000000000000000000000000000000': 6, // Circle Gateway wallet (USDC, eip155:5042)
};

function parsePrice(accept) {
  const extra = isRecord(accept.extra) ? accept.extra : {};
  const symbol = str(extra.name) ?? str(extra.symbol) ?? null;
  const human = str(accept.price);
  if (human) {
    const m = human.replace(/[$,\s]/g, '').match(/^(\d+(?:\.\d+)?)/);
    return { amountRaw: null, priceUsd: m ? Number(m[1]) : null, assetSymbol: symbol ?? 'USD' };
  }
  const rawVal = accept.amount ?? accept.maxAmountRequired;
  const raw = typeof rawVal === 'number' ? String(rawVal) : str(rawVal);
  if (!raw) return { amountRaw: null, priceUsd: null, assetSymbol: symbol };
  if (!/^\d+$/.test(raw)) {
    const n = Number(raw);
    return { amountRaw: raw, priceUsd: Number.isFinite(n) && /usd/i.test(symbol ?? '') ? n : null, assetSymbol: symbol };
  }
  const asset = (str(accept.asset) ?? '').toLowerCase();
  let decimals = Object.prototype.hasOwnProperty.call(USD_ASSETS, asset) ? USD_ASSETS[asset] : undefined;
  let isUsd = decimals != null;
  if (decimals === undefined) {
    const hinted = num(extra.decimals);
    if (/usd/i.test(symbol ?? '')) { decimals = hinted ?? 6; isUsd = true; }
    else if (hinted != null) { decimals = hinted; isUsd = false; }
  }
  if (decimals == null) return { amountRaw: raw, priceUsd: null, assetSymbol: symbol };
  const value = Number(raw) / 10 ** decimals;
  return { amountRaw: raw, priceUsd: isUsd && Number.isFinite(value) ? value : null, assetSymbol: symbol ?? (isUsd ? 'USDC' : null) };
}

const NETWORK_ALIASES = {
  base: 'eip155:8453',
  'base-mainnet': 'eip155:8453',
  'base-sepolia': 'eip155:84532',
  ethereum: 'eip155:1',
  mainnet: 'eip155:1',
  sepolia: 'eip155:11155111',
  polygon: 'eip155:137',
  'polygon-amoy': 'eip155:80002',
  avalanche: 'eip155:43114',
  'avalanche-fuji': 'eip155:43113',
  arbitrum: 'eip155:42161',
  'arbitrum-one': 'eip155:42161',
  optimism: 'eip155:10',
  sei: 'eip155:1329',
  'sei-testnet': 'eip155:1328',
  celo: 'eip155:42220',
  'celo-sepolia': 'eip155:11142220',
  unichain: 'eip155:130',
  monad: 'eip155:143',
  'bsc': 'eip155:56',
  'bnb': 'eip155:56',
  solana: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
  'solana-mainnet': 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
  'solana-devnet': 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
};

function normalizeNetwork(value) {
  const v = str(value);
  if (!v) return null;
  if (v.includes(':')) return v;
  return NETWORK_ALIASES[v.toLowerCase()] ?? v.toLowerCase();
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function isRecord(v) { return typeof v === 'object' && v !== null && !Array.isArray(v); }
function str(v) { return typeof v === 'string' && v.trim() !== '' ? v : undefined; }
function num(v) { return typeof v === 'number' && Number.isFinite(v) ? v : null; }
function uniq(arr) { return [...new Set(arr)]; }
function hostOf(url) { try { return new URL(url).hostname.toLowerCase(); } catch { return null; } }

/** ISO string from an ISO string, unix seconds or unix milliseconds. */
function iso(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') {
    const ms = v < 1e12 ? v * 1000 : v;
    const d = new Date(ms);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  if (typeof v === 'string') {
    if (/^\d{9,13}$/.test(v)) return iso(Number(v));
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  return null;
}

/** "3/8/2026" (US M/D/YYYY, OpenFacilitator) → ISO date. */
function usDate(v) {
  const s = str(v);
  if (!s) return null;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return iso(s);
  const d = new Date(Date.UTC(Number(m[3]), Number(m[1]) - 1, Number(m[2])));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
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

await main();
