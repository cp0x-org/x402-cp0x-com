#!/usr/bin/env node
// Builds the analysis digests an LLM (or a human) reads instead of the raw dumps:
//
//   node scripts/facilitators/digest.mjs [--date YYYY-MM-DD] [--prev YYYY-MM-DD] [--only id,id]
//
// Input:  data/facilitators/<date>/normalized/<id>.jsonl   (from normalize.mjs)
// Output: data/facilitators/<date>/digest/<id>.json        full numbers
//         data/facilitators/<date>/digest/<id>.md          the same, readable, ~20–40 KB
//         data/facilitators/<date>/digest/cross.{json,md}  overlap between facilitators
//
// --prev adds a "what changed" section for every facilitator that also has a
// normalized file under the previous date (added / removed resources, hosts,
// activity shifts, leaders then vs now).

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const args = parseArgs(process.argv.slice(2));
const date = args.date ?? new Date().toISOString().slice(0, 10);
const prevDate = args.prev ?? null;
const only = args.only ? new Set(args.only.split(',').map((s) => s.trim())) : null;

const normDir = path.join(root, 'data', 'facilitators', date, 'normalized');
const outDir = path.join(root, 'data', 'facilitators', date, 'digest');
await mkdir(outDir, { recursive: true });

const NOW = new Date(`${date}T23:59:59Z`).getTime();
const DAY = 86_400_000;

async function main() {
const ids = (await readdir(normDir)).filter((f) => f.endsWith('.jsonl')).map((f) => f.replace(/\.jsonl$/, ''));
const datasets = {};
for (const id of ids) {
  if (only && !only.has(id)) continue;
  datasets[id] = await readJsonl(path.join(normDir, `${id}.jsonl`));
}

for (const [id, rows] of Object.entries(datasets)) {
  const digest = buildDigest(id, rows);
  if (prevDate) {
    const prevFile = path.join(root, 'data', 'facilitators', prevDate, 'normalized', `${id}.jsonl`);
    try {
      const prevRows = await readJsonl(prevFile);
      digest.prev = buildDelta(rows, prevRows, prevDate);
    } catch {
      /* no previous snapshot for this facilitator */
    }
  }
  await writeFile(path.join(outDir, `${id}.json`), JSON.stringify(digest, null, 1));
  await writeFile(path.join(outDir, `${id}.md`), renderDigest(digest));
  console.log(`[${id}] ${rows.length} records → digest/${id}.{json,md}`);
}

if (Object.keys(datasets).length > 1) {
  const cross = buildCross(datasets);
  await writeFile(path.join(outDir, 'cross.json'), JSON.stringify(cross, null, 1));
  await writeFile(path.join(outDir, 'cross.md'), renderCross(cross));
  console.log(`[cross] ${Object.keys(datasets).length} facilitators → digest/cross.{json,md}`);
}
}

// ---------------------------------------------------------------------------
// Per-facilitator digest
// ---------------------------------------------------------------------------

function buildDigest(id, rows) {
  const hasActivity = rows.some((r) => r.calls30d != null || r.payers30d != null);
  const hasCallsTotal = rows.some((r) => r.callsTotal != null);
  const uniqueResources = new Set(rows.map((r) => r.resource)).size;
  const hosts = groupBy(rows, (r) => r.host ?? '(none)');

  const priced = rows.filter((r) => r.priceUsd != null);
  const prices = priced.map((r) => r.priceUsd).sort((a, b) => a - b);

  const active = rows.filter((r) => (r.calls30d ?? 0) > 0);
  const revenue = (r) => (r.priceUsd != null && r.calls30d != null ? r.priceUsd * r.calls30d : 0);

  const digest = {
    facilitator: id,
    date,
    total: rows.length,
    uniqueResources,
    duplicates: rows.length - uniqueResources,
    uniqueHosts: hosts.size,
    hasActivityMetrics: hasActivity,
    x402Version: countBy(rows, (r) => r.x402Version ?? 'unknown'),
    type: countBy(rows, (r) => r.type ?? 'unknown'),
    method: countBy(rows, (r) => r.method ?? 'unknown'),
    scheme: countBy(rows, (r) => r.scheme ?? 'unknown'),
    networks: topCounts(rows.flatMap((r) => (r.networks.length ? r.networks : ['(none)'])), 15).map(([n, c]) => ({ network: n, name: networkName(n), count: c })),
    multiNetworkListings: rows.filter((r) => r.networks.length > 1).length,
    assets: topCounts(rows.map((r) => r.assetSymbol ?? r.asset ?? '(none)'), 10),
    price: {
      withPrice: priced.length,
      free: priced.filter((r) => r.priceUsd === 0).length,
      buckets: {
        '<$0.001': priced.filter((r) => r.priceUsd > 0 && r.priceUsd < 0.001).length,
        '$0.001–0.01': priced.filter((r) => r.priceUsd >= 0.001 && r.priceUsd < 0.01).length,
        '$0.01–0.1': priced.filter((r) => r.priceUsd >= 0.01 && r.priceUsd < 0.1).length,
        '$0.1–1': priced.filter((r) => r.priceUsd >= 0.1 && r.priceUsd < 1).length,
        '$1–10': priced.filter((r) => r.priceUsd >= 1 && r.priceUsd < 10).length,
        '≥$10': priced.filter((r) => r.priceUsd >= 10).length,
      },
      median: quantile(prices, 0.5),
      p90: quantile(prices, 0.9),
      max: prices.length ? prices[prices.length - 1] : null,
      topPrices: [...priced].sort((a, b) => b.priceUsd - a.priceUsd).slice(0, 10).map((r) => ({ resource: r.resource, priceUsd: r.priceUsd, calls30d: r.calls30d })),
    },
    freshness: {
      lastUpdated: ageBuckets(rows.map((r) => r.lastUpdated)),
      lastUpdatedRange: range(rows.map((r) => r.lastUpdated)),
    },
    listing: {
      withDescription: rows.filter((r) => r.descriptionLength > 0).length,
      medianDescriptionLength: quantile(rows.map((r) => r.descriptionLength).sort((a, b) => a - b), 0.5),
      descriptionOver300: rows.filter((r) => r.descriptionLength >= 300).length,
      withTags: rows.filter((r) => r.tags.length > 0).length,
      withServiceName: rows.filter((r) => r.serviceName).length,
      withBazaarExtension: rows.filter((r) => r.hasBazaar).length,
      withInputSchema: rows.filter((r) => r.hasInputSchema).length,
    },
    topHostsByCount: topHosts(hosts, (rs) => rs.length, 30, revenue),
    categories: categorize(hasActivity ? rows.filter((r) => (r.payers30d ?? 0) >= 5 || (r.calls30d ?? 0) >= 20) : rows, hasActivity),
    extras: extras(id, rows),
    samples: {
      activeDescriptions: sample(hasActivity ? rows.filter((r) => (r.payers30d ?? 0) >= 5) : rows.filter((r) => r.descriptionLength > 0), 15).map(brief),
      inactiveDescriptions: hasActivity ? sample(rows.filter((r) => (r.calls30d ?? 0) === 0 && r.descriptionLength > 0), 10).map(brief) : [],
    },
  };

  if (hasActivity) {
    const payersOf = (r) => r.payers30d ?? 0;
    const callsOf = (r) => r.calls30d ?? 0;
    const farm = rows.filter((r) => payersOf(r) >= 50 && callsOf(r) > 0 && callsOf(r) / payersOf(r) < 1.2);
    digest.activity = {
      active30d: active.length,
      activeShare: round(active.length / rows.length, 3),
      payersGte6: rows.filter((r) => payersOf(r) >= 6).length,
      payersGte21: rows.filter((r) => payersOf(r) >= 21).length,
      payersGt100: rows.filter((r) => payersOf(r) > 100).length,
      payersGt500: rows.filter((r) => payersOf(r) > 500).length,
      sumCalls30d: sum(rows, callsOf),
      sumPayers30d: sum(rows, payersOf),
      lastCalled: ageBuckets(rows.map((r) => r.lastCalledAt)),
      estRevenue30dUsd: round(sum(rows, revenue), 2),
      farmSuspects: {
        count: farm.length,
        payers: sum(farm, payersOf),
        calls: sum(farm, callsOf),
        hosts: topCounts(farm.map((r) => r.host), 10),
      },
      activeSegment: {
        definition: 'payers30d >= 5 or calls30d >= 20',
        count: rows.filter((r) => payersOf(r) >= 5 || callsOf(r) >= 20).length,
      },
      topHostsByCalls: topHosts(hosts, (rs) => sum(rs, callsOf), 30, revenue),
      topHostsByPayers: topHosts(hosts, (rs) => sum(rs, payersOf), 30, revenue),
      topHostsByRevenue: topHosts(hosts, (rs) => sum(rs, revenue), 30, revenue),
      topResourcesByPayers: [...rows].sort((a, b) => payersOf(b) - payersOf(a)).slice(0, 50).map(brief),
      topResourcesByCalls: [...rows].sort((a, b) => callsOf(b) - callsOf(a)).slice(0, 30).map(brief),
      topResourcesByRevenue: [...rows].sort((a, b) => revenue(b) - revenue(a)).slice(0, 30).map((r) => ({ ...brief(r), revenue30d: round(revenue(r), 2) })),
      pricesOfActive: {
        withPrice: active.filter((r) => r.priceUsd != null).length,
        buckets: {
          '$0.001–0.01': active.filter((r) => r.priceUsd >= 0.001 && r.priceUsd < 0.01).length,
          '$0.01–0.1': active.filter((r) => r.priceUsd >= 0.01 && r.priceUsd < 0.1).length,
          '$0.1–1': active.filter((r) => r.priceUsd >= 0.1 && r.priceUsd < 1).length,
          '≥$1': active.filter((r) => r.priceUsd >= 1).length,
        },
      },
    };
  }
  if (hasCallsTotal) {
    digest.callsTotal = {
      sum: sum(rows, (r) => r.callsTotal ?? 0),
      withCalls: rows.filter((r) => (r.callsTotal ?? 0) > 0).length,
      lastCalled: ageBuckets(rows.map((r) => r.lastCalledAt)),
      top: [...rows].sort((a, b) => (b.callsTotal ?? 0) - (a.callsTotal ?? 0)).slice(0, 20).map((r) => ({ resource: r.resource, name: r.serviceName, callsTotal: r.callsTotal, lastCalledAt: r.lastCalledAt, valueProcessed: r.extra?.valueProcessed, priceUsd: r.priceUsd })),
    };
  }
  return digest;
}

function extras(id, rows) {
  const ex = (k) => countBy(rows, (r) => r.extra?.[k] ?? '(none)');
  switch (id) {
    case 'thirdweb':
      return { source: countBy(rows, (r) => r.source ?? '(none)') };
    case 'dexter':
      return {
        tier: ex('tier'),
        verificationStatus: ex('verificationStatus'),
        category: countBy(rows, (r) => r.category ?? '(none)'),
        qualityScore: histogram(rows.map((r) => r.extra?.qualityScore).filter((v) => v != null), [0, 50, 70, 80, 90, 95, 101]),
      };
    case 'ultravioletadao':
      return {
        source: countBy(rows, (r) => r.source ?? '(none)'),
        kind: ex('kind'),
        healthStatus: ex('healthStatus'),
        ownership: ex('ownership'),
        curationTier: ex('curationTier'),
        priceFreshness: ex('priceFreshness'),
        categorySource: ex('categorySource'),
        category: topCounts(rows.flatMap((r) => (r.category ? r.category.split(',') : ['(none)'])), 20),
        firstSeen: ageBuckets(rows.map((r) => r.extra?.firstSeen)),
        latencyMsMedian: quantile(rows.map((r) => r.extra?.latencyMs).filter((v) => v != null).sort((a, b) => a - b), 0.5),
      };
    case 'openfacilitator':
      return { successRate: histogram(rows.map((r) => r.extra?.successRate).filter((v) => v != null), [0, 50, 90, 99, 100.1]) };
    case 'goplausible':
      return {
        firstSeen: ageBuckets(rows.map((r) => r.extra?.firstSeen)),
        lastSeen: ageBuckets(rows.map((r) => r.extra?.lastSeen)),
        merchants: new Set(rows.map((r) => r.extra?.merchantId).filter(Boolean)).size,
        withOutputExample: rows.filter((r) => r.extra?.hasOutputExample).length,
      };
    case 'p2flux':
      return { site: countBy(rows, (r) => r.extra?.site ?? '(none)') };
    case 'payai':
      return { withToolName: rows.filter((r) => r.extra?.toolName).length, mimeType: ex('mimeType') };
    default:
      return {};
  }
}

// Keyword categorisation, same buckets as the 2026-07-08 report. Order matters:
// first match wins, so the more specific buckets come first.
const CATEGORY_RULES = [
  ['Agent email / communications', /\b(email|mailbox|inbox|sms|messag(e|ing)|chat room|dm\b)/i],
  ['People / company enrichment', /\b(enrich|person lookup|people (data|search)|company (data|search|lookup)|linkedin|whitepages|b2b contact)/i],
  ['Identity & verification', /\b(verif(y|ication)|kyc|aml|sanction|ofac|fraud|screen(ing)?|reputation|attest)/i],
  ['Web & social search / scraping', /\b(scrap(e|ing)|crawl|web search|search engine|serp|twitter|tweet|x\.com|reddit|youtube|tiktok|instagram|firecrawl|exa\b|tavily|browse)/i],
  ['News & information', /\b(news|headline|press|article|rss)/i],
  ['Trading signals', /\b(signal|microstructure|funding rate|open interest|liquidation|order ?book|technical indicator|rsi\b|macd|backtest|alpha|whale)/i],
  ['Crypto / DeFi data', /\b(token|defi|on-?chain|wallet|blockchain|ethereum|solana|bitcoin|crypto|dex\b|swap|yield|apy|tvl|nft|rpc|gas (price|estimate)|ens\b|smart contract|pool|staking|lending|vault)/i],
  ['AI inference & generation', /\b(llm|gpt|claude|gemini|inference|completion|image gen|generate (an? )?(image|video|audio|text)|text-to|embedding|transcri(be|ption)|tts\b|speech|ocr|summariz|translat|model)/i],
  ['Utilities (weather, geo, conversion)', /\b(weather|forecast|geocod|timezone|time zone|unit convert|currency|exchange rate|fx rate|holiday|calendar|ip (lookup|geo)|dns|whois|qr code|uuid|hash|random|lorem|zip code|postal|distance)/i],
  ['Finance / stocks', /\b(stock|equity|equities|sec filing|edgar|earnings|ticker|forex|options chain|etf)/i],
  ['Developer tools / infra', /\b(api proxy|webhook|cron|storage|ipfs|hosting|deploy|compute|gpu|database|sql|monitor|uptime|ping|health ?check|test endpoint|echo|hello world|example|demo)/i],
];

function categorize(rows, hasActivity) {
  const buckets = new Map(CATEGORY_RULES.map(([name]) => [name, []]));
  buckets.set('Other / unclassified', []);
  for (const r of rows) {
    const text = `${r.serviceName ?? ''} ${r.description ?? ''} ${r.tags.join(' ')} ${r.category ?? ''} ${r.host ?? ''}`;
    const hit = CATEGORY_RULES.find(([, re]) => re.test(text));
    buckets.get(hit ? hit[0] : 'Other / unclassified').push(r);
  }
  const out = [];
  for (const [name, rs] of buckets) {
    if (!rs.length) continue;
    const entry = { category: name, resources: rs.length, hosts: new Set(rs.map((r) => r.host)).size };
    if (hasActivity) {
      entry.payers30d = sum(rs, (r) => r.payers30d ?? 0);
      entry.calls30d = sum(rs, (r) => r.calls30d ?? 0);
      entry.estRevenue30d = round(sum(rs, (r) => (r.priceUsd ?? 0) * (r.calls30d ?? 0)), 2);
      entry.leaders = [...rs].sort((a, b) => (b.payers30d ?? 0) - (a.payers30d ?? 0)).slice(0, 3).map((r) => r.host);
    } else {
      entry.leaders = topCounts(rs.map((r) => r.host), 3).map(([h]) => h);
    }
    out.push(entry);
  }
  return { segment: hasActivity ? 'active (payers30d >= 5 or calls30d >= 20)' : 'all listings', total: rows.length, buckets: out.sort((a, b) => (b.payers30d ?? b.resources) - (a.payers30d ?? a.resources)) };
}

// ---------------------------------------------------------------------------
// Delta vs previous snapshot
// ---------------------------------------------------------------------------

function buildDelta(rows, prevRows, prevDate) {
  const now = new Map(rows.map((r) => [r.resource, r]));
  const prev = new Map(prevRows.map((r) => [r.resource, r]));
  const added = rows.filter((r) => !prev.has(r.resource));
  const removed = prevRows.filter((r) => !now.has(r.resource));
  const kept = rows.filter((r) => prev.has(r.resource));
  const hostsNow = new Set(rows.map((r) => r.host));
  const hostsPrev = new Set(prevRows.map((r) => r.host));
  const payers = (r) => r?.payers30d ?? 0;
  const calls = (r) => r?.calls30d ?? 0;
  const hasActivity = rows.some((r) => r.payers30d != null) && prevRows.some((r) => r.payers30d != null);

  const delta = {
    prevDate,
    prevTotal: prevRows.length,
    total: rows.length,
    added: added.length,
    removed: removed.length,
    kept: kept.length,
    hostsPrev: hostsPrev.size,
    hostsNow: hostsNow.size,
    hostsAdded: [...hostsNow].filter((h) => !hostsPrev.has(h)).length,
    hostsRemoved: [...hostsPrev].filter((h) => !hostsNow.has(h)).length,
    topNewHosts: topCounts(added.map((r) => r.host), 25),
    topRemovedHosts: topCounts(removed.map((r) => r.host), 25),
  };
  if (hasActivity) {
    const activeNow = rows.filter((r) => calls(r) > 0).length;
    const activePrev = prevRows.filter((r) => calls(r) > 0).length;
    const byHostNow = groupBy(rows, (r) => r.host);
    const byHostPrev = groupBy(prevRows, (r) => r.host);
    const hostDelta = [];
    for (const h of new Set([...byHostNow.keys(), ...byHostPrev.keys()])) {
      const n = byHostNow.get(h) ?? [];
      const p = byHostPrev.get(h) ?? [];
      hostDelta.push({ host: h, payersPrev: sum(p, payers), payersNow: sum(n, payers), callsPrev: sum(p, calls), callsNow: sum(n, calls), listingsPrev: p.length, listingsNow: n.length });
    }
    Object.assign(delta, {
      activePrev,
      activeNow,
      payersGte21Prev: prevRows.filter((r) => payers(r) >= 21).length,
      payersGte21Now: rows.filter((r) => payers(r) >= 21).length,
      sumCallsPrev: sum(prevRows, calls),
      sumCallsNow: sum(rows, calls),
      sumPayersPrev: sum(prevRows, payers),
      sumPayersNow: sum(rows, payers),
      addedActive: added.filter((r) => calls(r) > 0).length,
      addedWithPayersGte5: added.filter((r) => payers(r) >= 5).length,
      removedWereActive: removed.filter((r) => calls(r) > 0).length,
      topHostGainersByPayers: [...hostDelta].sort((a, b) => (b.payersNow - b.payersPrev) - (a.payersNow - a.payersPrev)).slice(0, 20),
      topHostLosersByPayers: [...hostDelta].sort((a, b) => (a.payersNow - a.payersPrev) - (b.payersNow - b.payersPrev)).slice(0, 20),
      topHostGainersByCalls: [...hostDelta].sort((a, b) => (b.callsNow - b.callsPrev) - (a.callsNow - a.callsPrev)).slice(0, 20),
      prevLeadersNow: [...prevRows].sort((a, b) => payers(b) - payers(a)).slice(0, 25).map((p) => {
        const n = now.get(p.resource);
        return { resource: p.resource, payersPrev: payers(p), payersNow: n ? payers(n) : null, callsPrev: calls(p), callsNow: n ? calls(n) : null, status: n ? 'listed' : 'gone' };
      }),
      newLeaders: [...added].sort((a, b) => payers(b) - payers(a)).slice(0, 25).map(brief),
    });
  }
  return delta;
}

// ---------------------------------------------------------------------------
// Cross-facilitator overlap
// ---------------------------------------------------------------------------

function buildCross(datasets) {
  const ids = Object.keys(datasets);
  const resSets = Object.fromEntries(ids.map((id) => [id, new Set(datasets[id].map((r) => r.resource))]));
  const hostSets = Object.fromEntries(ids.map((id) => [id, new Set(datasets[id].map((r) => r.host))]));
  const matrix = {};
  for (const a of ids) {
    matrix[a] = {};
    for (const b of ids) matrix[a][b] = a === b ? resSets[a].size : intersect(resSets[a], resSets[b]);
  }
  const hostMatrix = {};
  for (const a of ids) {
    hostMatrix[a] = {};
    for (const b of ids) hostMatrix[a][b] = a === b ? hostSets[a].size : intersect(hostSets[a], hostSets[b]);
  }
  const allRes = new Set(ids.flatMap((id) => [...resSets[id]]));
  const allHosts = new Set(ids.flatMap((id) => [...hostSets[id]]));
  const perFac = ids.map((id) => {
    const others = ids.filter((o) => o !== id);
    const uniqueRes = [...resSets[id]].filter((r) => !others.some((o) => resSets[o].has(r))).length;
    const uniqueHosts = [...hostSets[id]].filter((h) => !others.some((o) => hostSets[o].has(h))).length;
    const notInCoinbase = resSets['coinbase-cdp'] && id !== 'coinbase-cdp' ? [...resSets[id]].filter((r) => !resSets['coinbase-cdp'].has(r)).length : null;
    return { facilitator: id, resources: resSets[id].size, hosts: hostSets[id].size, uniqueResources: uniqueRes, uniqueHosts, notInCoinbase };
  });
  // Hosts seen on most facilitators.
  const hostFac = new Map();
  for (const id of ids) for (const h of hostSets[id]) hostFac.set(h, (hostFac.get(h) ?? []).concat(id));
  const multiHosts = [...hostFac.entries()].filter(([, f]) => f.length >= 3).sort((a, b) => b[1].length - a[1].length).slice(0, 40).map(([h, f]) => ({ host: h, facilitators: f }));
  return { date, facilitators: ids, unionResources: allRes.size, unionHosts: allHosts.size, perFacilitator: perFac, resourceOverlap: matrix, hostOverlap: hostMatrix, hostsOnManyFacilitators: multiHosts };
}

// ---------------------------------------------------------------------------
// Markdown rendering
// ---------------------------------------------------------------------------

function renderDigest(d) {
  const L = [];
  L.push(`# ${d.facilitator} — discovery digest ${d.date}`, '');
  L.push(`Listings: **${fmt(d.total)}** (unique resources ${fmt(d.uniqueResources)}, duplicates ${d.duplicates}, unique hosts ${fmt(d.uniqueHosts)}). Activity metrics: ${d.hasActivityMetrics ? 'yes' : 'no'}.`, '');
  L.push('## Shape', '', kv('x402Version', d.x402Version), kv('type', d.type), kv('method', d.method), kv('scheme', d.scheme), `- multi-network listings: ${d.multiNetworkListings}`, '');
  L.push('## Networks', '', table(['network', 'name', 'count'], d.networks.map((n) => [n.network, n.name, fmt(n.count)])));
  L.push('## Assets', '', table(['asset', 'count'], d.assets.map(([a, c]) => [a, fmt(c)])));
  L.push('## Price (USD per call)', '', `- with parseable USD price: ${fmt(d.price.withPrice)} (free/zero: ${d.price.free})`, `- median ${money(d.price.median)}, p90 ${money(d.price.p90)}, max ${money(d.price.max)}`, '', table(['bucket', 'count'], Object.entries(d.price.buckets).map(([b, c]) => [b, fmt(c)])));
  L.push('Most expensive:', '', table(['resource', 'price', 'calls30d'], d.price.topPrices.map((r) => [r.resource, money(r.priceUsd), r.calls30d ?? '—'])));
  L.push('## Freshness (lastUpdated)', '', table(['age', 'count'], Object.entries(d.freshness.lastUpdated).map(([b, c]) => [b, fmt(c)])), `range: ${d.freshness.lastUpdatedRange.min ?? '—'} … ${d.freshness.lastUpdatedRange.max ?? '—'}`, '');
  L.push('## Listing quality', '', ...Object.entries(d.listing).map(([k, v]) => `- ${k}: ${fmt(v)}`), '');
  if (d.activity) {
    const a = d.activity;
    L.push('## Activity (30-day metrics from the catalog)', '');
    L.push(`- active (calls30d > 0): ${fmt(a.active30d)} (${pct(a.activeShare)})`, `- payers ≥ 6: ${fmt(a.payersGte6)}; ≥ 21: ${fmt(a.payersGte21)}; > 100: ${fmt(a.payersGt100)}; > 500: ${fmt(a.payersGt500)}`, `- Σ calls30d: ${fmt(a.sumCalls30d)}; Σ payers30d (not deduplicated across resources): ${fmt(a.sumPayers30d)}`, `- estimated revenue 30d (price × calls): $${fmt(a.estRevenue30dUsd)}`, `- active segment (${a.activeSegment.definition}): ${fmt(a.activeSegment.count)}`, `- farm suspects (payers ≥ 50 and calls/payers < 1.2): ${a.farmSuspects.count} resources, ${fmt(a.farmSuspects.payers)} payers, ${fmt(a.farmSuspects.calls)} calls; hosts: ${a.farmSuspects.hosts.map(([h, c]) => `${h} (${c})`).join(', ') || '—'}`, '');
    L.push('lastCalledAt age:', '', table(['age', 'count'], Object.entries(a.lastCalled).map(([b, c]) => [b, fmt(c)])));
    L.push('Prices of active resources:', '', table(['bucket', 'count'], Object.entries(a.pricesOfActive.buckets).map(([b, c]) => [b, fmt(c)])));
    L.push('### Top hosts by unique payers (30d)', '', hostTable(a.topHostsByPayers));
    L.push('### Top hosts by calls (30d)', '', hostTable(a.topHostsByCalls));
    L.push('### Top hosts by estimated revenue (30d)', '', hostTable(a.topHostsByRevenue));
    L.push('### Top 50 resources by unique payers', '', resTable(a.topResourcesByPayers));
    L.push('### Top 30 resources by calls', '', resTable(a.topResourcesByCalls));
    L.push('### Top 30 resources by estimated revenue', '', resTable(a.topResourcesByRevenue, true));
  }
  if (d.callsTotal) {
    L.push('## Lifetime calls (trustScore)', '', `- Σ calls: ${fmt(d.callsTotal.sum)}; resources with calls: ${d.callsTotal.withCalls}`, '', table(['age of lastCalled', 'count'], Object.entries(d.callsTotal.lastCalled).map(([b, c]) => [b, fmt(c)])), table(['resource', 'name', 'calls', 'lastCalled', 'value', 'price'], d.callsTotal.top.map((r) => [r.resource, r.name ?? '', fmt(r.callsTotal), (r.lastCalledAt ?? '').slice(0, 10), r.valueProcessed ?? '', money(r.priceUsd)])));
  }
  L.push('## Top hosts by number of listings', '', hostTable(d.topHostsByCount));
  L.push(`## Categories (${d.categories.segment}: ${fmt(d.categories.total)} listings; keyword heuristic, first match wins)`, '', table(['category', 'resources', 'hosts', 'payers30d', 'calls30d', 'est. revenue', 'leaders'], d.categories.buckets.map((b) => [b.category, fmt(b.resources), fmt(b.hosts), b.payers30d != null ? fmt(b.payers30d) : '—', b.calls30d != null ? fmt(b.calls30d) : '—', b.estRevenue30d != null ? `$${fmt(b.estRevenue30d)}` : '—', b.leaders.join(', ')])));
  if (Object.keys(d.extras).length) {
    L.push('## Facilitator-specific fields', '');
    for (const [k, v] of Object.entries(d.extras)) {
      if (Array.isArray(v)) L.push(`- ${k}: ${v.map(([a, c]) => `${a} (${fmt(c)})`).join(', ')}`);
      else if (v && typeof v === 'object') L.push(kv(k, v));
      else L.push(`- ${k}: ${v}`);
    }
    L.push('');
  }
  if (d.prev) {
    const p = d.prev;
    L.push(`## Change since ${p.prevDate}`, '');
    L.push(`- listings: ${fmt(p.prevTotal)} → ${fmt(p.total)} (added ${fmt(p.added)}, removed ${fmt(p.removed)}, kept ${fmt(p.kept)})`, `- hosts: ${fmt(p.hostsPrev)} → ${fmt(p.hostsNow)} (new ${fmt(p.hostsAdded)}, gone ${fmt(p.hostsRemoved)})`);
    if (p.activeNow != null) {
      L.push(`- active (calls > 0): ${fmt(p.activePrev)} → ${fmt(p.activeNow)}; payers ≥ 21: ${fmt(p.payersGte21Prev)} → ${fmt(p.payersGte21Now)}`, `- Σ calls30d: ${fmt(p.sumCallsPrev)} → ${fmt(p.sumCallsNow)}; Σ payers30d: ${fmt(p.sumPayersPrev)} → ${fmt(p.sumPayersNow)}`, `- of added: active ${fmt(p.addedActive)}, with ≥ 5 payers ${fmt(p.addedWithPayersGte5)}; of removed: were active ${fmt(p.removedWereActive)}`, '');
      L.push('### Hosts gaining the most unique payers', '', deltaTable(p.topHostGainersByPayers));
      L.push('### Hosts losing the most unique payers', '', deltaTable(p.topHostLosersByPayers));
      L.push('### Hosts gaining the most calls', '', deltaTable(p.topHostGainersByCalls));
      L.push(`### Where the ${p.prevDate} top-25 (by payers) are now`, '', table(['resource', 'payers then', 'payers now', 'calls then', 'calls now', 'status'], p.prevLeadersNow.map((r) => [r.resource, fmt(r.payersPrev), r.payersNow == null ? '—' : fmt(r.payersNow), fmt(r.callsPrev), r.callsNow == null ? '—' : fmt(r.callsNow), r.status])));
      L.push('### New listings with the most payers', '', resTable(p.newLeaders));
    } else L.push('');
    L.push('New hosts with most listings:', '', table(['host', 'listings'], p.topNewHosts.map(([h, c]) => [h, fmt(c)])));
    L.push('Removed hosts with most listings:', '', table(['host', 'listings'], p.topRemovedHosts.map(([h, c]) => [h, fmt(c)])));
  }
  L.push('## Sample descriptions (active / popular)', '', ...d.samples.activeDescriptions.map((r) => `- **${r.host}** (${r.payers30d ?? '—'} payers, ${r.calls30d ?? '—'} calls, ${money(r.priceUsd)}): ${r.description}`), '');
  if (d.samples.inactiveDescriptions.length) L.push('## Sample descriptions (zero calls)', '', ...d.samples.inactiveDescriptions.map((r) => `- **${r.host}** (${money(r.priceUsd)}): ${r.description}`), '');
  return L.join('\n');
}

function renderCross(c) {
  const L = [`# Cross-facilitator overlap ${c.date}`, '', `Union: ${fmt(c.unionResources)} unique resource URLs, ${fmt(c.unionHosts)} unique hosts across ${c.facilitators.join(', ')}.`, ''];
  L.push('## Per facilitator', '', table(['facilitator', 'resources', 'hosts', 'resources seen nowhere else', 'hosts seen nowhere else', 'resources not in coinbase-cdp'], c.perFacilitator.map((p) => [p.facilitator, fmt(p.resources), fmt(p.hosts), fmt(p.uniqueResources), fmt(p.uniqueHosts), p.notInCoinbase == null ? '—' : fmt(p.notInCoinbase)])));
  L.push('## Resource URL overlap (exact match)', '', table(['', ...c.facilitators], c.facilitators.map((a) => [a, ...c.facilitators.map((b) => fmt(c.resourceOverlap[a][b]))])));
  L.push('## Host overlap', '', table(['', ...c.facilitators], c.facilitators.map((a) => [a, ...c.facilitators.map((b) => fmt(c.hostOverlap[a][b]))])));
  L.push('## Hosts listed on 3+ facilitators', '', table(['host', 'facilitators'], c.hostsOnManyFacilitators.map((h) => [h.host, h.facilitators.join(', ')])));
  return L.join('\n');
}

function hostTable(rows) {
  return table(['host', 'listings', 'payers30d', 'calls30d', 'est. revenue', 'median price'], rows.map((h) => [h.host, fmt(h.listings), h.payers30d == null ? '—' : fmt(h.payers30d), h.calls30d == null ? '—' : fmt(h.calls30d), h.revenue30d == null ? '—' : `$${fmt(h.revenue30d)}`, money(h.medianPrice)]));
}
function resTable(rows, withRevenue = false) {
  return table(['resource', 'payers', 'calls', 'price', ...(withRevenue ? ['revenue'] : []), 'last called', 'description'], rows.map((r) => [r.resource, r.payers30d ?? '—', r.calls30d ?? '—', money(r.priceUsd), ...(withRevenue ? [`$${fmt(r.revenue30d)}`] : []), (r.lastCalledAt ?? '').slice(0, 10), r.description]));
}
function deltaTable(rows) {
  return table(['host', 'payers then', 'payers now', 'calls then', 'calls now', 'listings then', 'listings now'], rows.map((h) => [h.host, fmt(h.payersPrev), fmt(h.payersNow), fmt(h.callsPrev), fmt(h.callsNow), fmt(h.listingsPrev), fmt(h.listingsNow)]));
}
function table(headers, rows) {
  const esc = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return [`| ${headers.join(' | ')} |`, `|${headers.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`), ''].join('\n');
}
function kv(name, obj) {
  return `- ${name}: ${Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} (${fmt(v)})`).join(', ')}`;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function brief(r) {
  return { resource: r.resource, host: r.host, payers30d: r.payers30d, calls30d: r.calls30d, priceUsd: r.priceUsd, lastCalledAt: r.lastCalledAt, serviceName: r.serviceName, description: (r.description ?? '').slice(0, 220) };
}
function topHosts(hosts, metric, n, revenue) {
  return [...hosts.entries()].map(([host, rs]) => ({ host, listings: rs.length, metric: metric(rs), payers30d: rs.some((r) => r.payers30d != null) ? sum(rs, (r) => r.payers30d ?? 0) : null, calls30d: rs.some((r) => r.calls30d != null) ? sum(rs, (r) => r.calls30d ?? 0) : null, revenue30d: rs.some((r) => r.calls30d != null) ? round(sum(rs, revenue), 2) : null, medianPrice: quantile(rs.map((r) => r.priceUsd).filter((v) => v != null).sort((a, b) => a - b), 0.5) })).sort((a, b) => b.metric - a.metric).slice(0, n);
}
function ageBuckets(values) {
  const b = { '≤1d': 0, '1–7d': 0, '7–30d': 0, '30–90d': 0, '>90d': 0, none: 0 };
  for (const v of values) {
    if (!v) { b.none++; continue; }
    const age = (NOW - new Date(v).getTime()) / DAY;
    if (age <= 1) b['≤1d']++; else if (age <= 7) b['1–7d']++; else if (age <= 30) b['7–30d']++; else if (age <= 90) b['30–90d']++; else b['>90d']++;
  }
  return b;
}
function range(values) {
  const v = values.filter(Boolean).sort();
  return { min: v[0] ?? null, max: v[v.length - 1] ?? null };
}
function histogram(values, edges) {
  const out = {};
  for (let i = 0; i < edges.length - 1; i++) out[`${edges[i]}–${edges[i + 1]}`] = values.filter((v) => v >= edges[i] && v < edges[i + 1]).length;
  return out;
}
function groupBy(rows, key) {
  const m = new Map();
  for (const r of rows) { const k = key(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return m;
}
function countBy(rows, key) {
  const m = {};
  for (const r of rows) { const k = key(r); m[k] = (m[k] ?? 0) + 1; }
  return m;
}
function topCounts(values, n) {
  const m = new Map();
  for (const v of values) m.set(v, (m.get(v) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}
function sum(rows, f) { let s = 0; for (const r of rows) s += f(r) || 0; return s; }
function quantile(sorted, q) { if (!sorted.length) return null; const i = Math.min(sorted.length - 1, Math.floor(q * sorted.length)); return sorted[i]; }
function intersect(a, b) { let n = 0; for (const x of a) if (b.has(x)) n++; return n; }
function round(v, d) { return v == null ? null : Math.round(v * 10 ** d) / 10 ** d; }
function sample(rows, n) { // deterministic spread, not random: every k-th item
  if (rows.length <= n) return rows;
  const step = rows.length / n;
  return Array.from({ length: n }, (_, i) => rows[Math.floor(i * step)]);
}
function fmt(v) { return v == null ? '—' : typeof v === 'number' ? v.toLocaleString('en-US') : String(v); }
function pct(v) { return v == null ? '—' : `${Math.round(v * 1000) / 10}%`; }
function money(v) { return v == null ? '—' : v === 0 ? '$0' : v < 0.01 ? `$${v.toFixed(4).replace(/0+$/, '')}` : `$${v.toFixed(2).replace(/\.?0+$/, '')}`; }
function networkName(id) {
  const names = { 'eip155:1': 'Ethereum', 'eip155:10': 'Optimism', 'eip155:56': 'BNB Chain', 'eip155:130': 'Unichain', 'eip155:137': 'Polygon', 'eip155:143': 'Monad', 'eip155:1329': 'Sei', 'eip155:8453': 'Base', 'eip155:84532': 'Base Sepolia', 'eip155:42161': 'Arbitrum', 'eip155:42220': 'Celo', 'eip155:43114': 'Avalanche', 'eip155:43113': 'Avalanche Fuji', 'eip155:80002': 'Polygon Amoy', 'eip155:11155111': 'Sepolia', 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp': 'Solana', 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1': 'Solana Devnet', 'solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z': 'Solana Testnet' };
  if (names[id]) return names[id];
  const [ns, ref] = String(id).split(':');
  if (ns === 'eip155' && ref) return `Chain ${ref}`;
  return ns ? ns.charAt(0).toUpperCase() + ns.slice(1) : String(id);
}
async function readJsonl(file) {
  const text = await readFile(file, 'utf8');
  return text.split('\n').filter(Boolean).map((l) => JSON.parse(l));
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
