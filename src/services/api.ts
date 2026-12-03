// Loads the cp0x services catalog from the x402 server's OpenAPI 3.0 spec
// (GET /openapi.json) and, best effort, enriches it with the Bazaar discovery
// names, tags and descriptions from GET /api/v1/free/cp0x-resources. The spec
// is the source of truth: when the catalog endpoint fails the page still works.
// Everything off the wire is validated; malformed operations are dropped.

import { x402ApiUrl } from '@/config';
import { fetchCp0xResources } from '@/cp0x/api';
import type { Cp0xResource } from '@/cp0x/types';
import type {
  ServiceOperation,
  ServiceParam,
  ServicePrice,
  ServiceProtocol,
  ServicesCatalog,
} from './types';

const REQUEST_TIMEOUT_MS = 25_000;

/** Path prefixes of the x402 server (see x402-api internal/controller/restapi/router.go). */
const PROTOCOL_PREFIX: Record<ServiceProtocol, string> = {
  x402: '/api/v1/x402',
};
const FREE_PREFIX = '/api/v1/free';

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete'];

type Json = Record<string, unknown>;

function isRecord(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined;
}

function asNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

// Every URL below is built from the one configured backend (X402_API_URL in
// config.js), never from the interface's own origin: the interface
// (x402.cp0x.com) and the API (x402-api.cp0x.com) live on different hosts.

/** Absolute URL of the x402 server's OpenAPI 3.0 spec. */
export function openApiUrl(): string {
  return `${x402ApiUrl}/openapi.json`;
}

/** Absolute URL of the x402 server's Swagger UI. */
export function swaggerUrl(): string {
  return `${x402ApiUrl}/swagger/index.html`;
}

/** Absolute URL of the Bazaar-style catalog of the paid endpoints. */
export function catalogUrl(): string {
  return `${x402ApiUrl}${FREE_PREFIX}/cp0x-resources`;
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  try {
    return await res.json();
  } catch {
    throw new Error('invalid JSON response');
  }
}

/**
 * Base URL the spec's paths are served under. Per OpenAPI, a relative
 * servers[0].url (x402-api publishes "/") is resolved against the location of
 * the spec document itself — i.e. the configured backend, not this page. An
 * absolute servers[0].url is used as is; no servers means the spec's origin.
 */
function resolveServerUrl(spec: Json, specUrl: string): string {
  const servers = Array.isArray(spec.servers) ? spec.servers : [];
  const first = isRecord(servers[0]) ? asString(servers[0].url) : undefined;
  try {
    return new URL(first ?? '/', specUrl).href.replace(/\/+$/, '');
  } catch {
    return new URL(specUrl).origin;
  }
}

// The server appends "\n\n**Price:** 0.005 USDC on Base per request." to every
// paid description; the page shows the price separately, so strip it.
function stripPriceLine(description?: string): string | undefined {
  if (!description) return undefined;
  const stripped = description.replace(/\s*\*\*Price:\*\*[^\n]*$/, '').trim();
  return stripped || undefined;
}

function parsePrice(value: unknown): ServicePrice | undefined {
  if (!isRecord(value)) return undefined;
  const price = asString(value.price);
  if (!price) return undefined;
  return {
    price,
    symbol: asString(value.symbol) ?? '',
    amount: asString(value.amount),
    decimals: asNumber(value.decimals),
    asset: asString(value.asset),
    network: asString(value.network),
    networkName: asString(value.networkName),
    payTo: asString(value.payTo),
    scheme: asString(value.scheme),
  };
}

function parseParam(value: unknown): ServiceParam | null {
  if (!isRecord(value)) return null;
  const name = asString(value.name);
  const location = asString(value.in);
  if (!name || !location) return null;
  const schema = isRecord(value.schema) ? value.schema : undefined;
  return {
    name,
    in: location,
    required: value.required === true,
    type: asString(schema?.type),
    description: asString(value.description),
  };
}

/** "/api/v1/x402/morpho/markets/{marketId}" → "morpho-markets-marketid". */
function anchorId(path: string, prefix: string): string {
  return (
    path
      .slice(prefix.length)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'root'
  );
}

/** The route key cp0x-resources uses: path below the prefix in gin notation. */
function routeKey(path: string, prefix: string): string {
  return path.slice(prefix.length).replace(/\{([^}]+)\}/g, ':$1');
}

/** Indexes catalog entries by their route key (the URL path below the x402 prefix). */
function indexCatalog(items: Cp0xResource[], prefix: string): Map<string, Cp0xResource> {
  const index = new Map<string, Cp0xResource>();
  for (const item of items) {
    // The resource URL keeps ":param" segments verbatim; take the part after the prefix.
    const at = item.resource.indexOf(`${prefix}/`);
    if (at >= 0) index.set(item.resource.slice(at + prefix.length), item);
  }
  return index;
}

function parseOperations(
  spec: Json,
  serverUrl: string,
  prefix: string,
  catalog: Map<string, Cp0xResource>,
): ServiceOperation[] {
  if (!isRecord(spec.paths)) return [];
  const operations: ServiceOperation[] = [];
  for (const [path, item] of Object.entries(spec.paths)) {
    if (!path.startsWith(`${prefix}/`) || !isRecord(item)) continue;
    for (const method of HTTP_METHODS) {
      const op = item[method];
      if (!isRecord(op)) continue;
      const key = routeKey(path, prefix);
      const entry = catalog.get(key);
      const tags = Array.isArray(op.tags) ? op.tags.filter((t): t is string => typeof t === 'string') : [];
      const summary = asString(op.summary);
      operations.push({
        id: anchorId(path, prefix),
        method: method.toUpperCase(),
        path,
        url: `${serverUrl}${path}`,
        name: entry?.name ?? summary ?? key,
        summary,
        description: stripPriceLine(asString(op.description)),
        discoveryDescription: entry?.description,
        group: tags[0] ?? 'other',
        provider: key.split('/').filter(Boolean)[0] ?? 'other',
        tags: entry?.tags ?? [],
        params: Array.isArray(op.parameters)
          ? op.parameters.map(parseParam).filter((p): p is ServiceParam => p !== null)
          : [],
        price: parsePrice(op['x-price']),
      });
    }
  }
  return operations.sort((a, b) => a.path.localeCompare(b.path));
}

/** Loads the catalog of one protocol's services from the API's OpenAPI spec. */
export async function fetchServicesCatalog(protocol: ServiceProtocol = 'x402'): Promise<ServicesCatalog> {
  const specUrl = openApiUrl();
  const [spec, catalog] = await Promise.all([
    fetchJson(specUrl),
    // Enrichment only: names/tags/discovery texts. Never fails the page.
    fetchCp0xResources().then((page) => page.items).catch(() => [] as Cp0xResource[]),
  ]);
  if (!isRecord(spec) || !isRecord(spec.paths)) throw new Error('unexpected OpenAPI document');

  const prefix = PROTOCOL_PREFIX[protocol];
  const serverUrl = resolveServerUrl(spec, specUrl);
  const info = isRecord(spec.info) ? spec.info : {};

  return {
    protocol,
    title: asString(info.title) ?? 'cp0x API',
    version: asString(info.version),
    baseUrl: serverUrl,
    specUrl,
    paid: parseOperations(spec, serverUrl, prefix, indexCatalog(catalog, prefix)),
    free: parseOperations(spec, serverUrl, FREE_PREFIX, new Map()),
  };
}

/** "0.005 USDC" — the price as one string, or undefined for free operations. */
export function formatPrice(price?: ServicePrice): string | undefined {
  if (!price) return undefined;
  return price.symbol ? `${price.price} ${price.symbol}` : price.price;
}

/** A ready-to-run curl line for an operation, with required query params filled with placeholders. */
export function curlExample(op: ServiceOperation): string {
  const query = op.params
    .filter((p) => p.in === 'query' && p.required)
    .map((p) => `${encodeURIComponent(p.name)}=<${p.name}>`)
    .join('&');
  const url = query ? `${op.url}?${query}` : op.url;
  return `curl -i '${url}'`;
}
