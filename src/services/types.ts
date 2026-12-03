// Types of the cp0x services catalog. It is built from the OpenAPI 3.0 spec
// that each x402-api server publishes at GET /openapi.json (see x402-api
// internal/controller/restapi/openapi.go): every paid operation there carries
// its price as `x-price`. Only the fields the page needs are modelled; the rest
// of the spec is ignored.

/** A payment protocol cp0x sells its endpoints over. Only x402 for now. */
export type ServiceProtocol = 'x402';

export interface ServiceParam {
  name: string;
  /** path | query | header */
  in: string;
  required: boolean;
  /** JSON schema type: string, integer, number, boolean, array… */
  type?: string;
  description?: string;
}

/** Machine-readable price of one paid operation (the spec's `x-price`). */
export interface ServicePrice {
  /** Human-readable amount, e.g. "0.005". */
  price: string;
  symbol: string;
  /** Atomic units, e.g. "5000". */
  amount?: string;
  decimals?: number;
  /** Token contract address. */
  asset?: string;
  /** CAIP-2 id, e.g. "eip155:8453". */
  network?: string;
  networkName?: string;
  payTo?: string;
  scheme?: string;
}

export interface ServiceOperation {
  /** Stable DOM/anchor id derived from the path, e.g. "morpho-markets-marketid". */
  id: string;
  method: string;
  /** OpenAPI path template, e.g. /api/v1/x402/morpho/markets/{marketId}. */
  path: string;
  /** Absolute URL of the endpoint (path params left as {name}). */
  url: string;
  /** Display name: the Bazaar catalog name when known, else the spec summary. */
  name: string;
  summary?: string;
  /** Technical description from the spec, without the trailing price line. */
  description?: string;
  /** Agent-oriented discovery text from the Bazaar catalog, when known. */
  discoveryDescription?: string;
  /** OpenAPI tag (functional group: markets, vaults, yields…). */
  group: string;
  /** Provider — the first path segment after the mode prefix (morpho, pendle…). */
  provider: string;
  /** Bazaar search tags. */
  tags: string[];
  params: ServiceParam[];
  /** Present on paid operations only. */
  price?: ServicePrice;
}

export interface ServicesCatalog {
  protocol: ServiceProtocol;
  title: string;
  version?: string;
  /** Absolute base URL of the API the operations are served by. */
  baseUrl: string;
  /** Where the spec was loaded from (absolute). */
  specUrl: string;
  /** Paid operations under the protocol's prefix. */
  paid: ServiceOperation[];
  /** Free helper operations (facilitator registry, catalog…). */
  free: ServiceOperation[];
}
