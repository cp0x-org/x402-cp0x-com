interface RuntimeEnv {
  X402_API_URL?: string;
  /** @deprecated use X402_API_URL */
  CP0X_SERVICES_API_URL?: string;
  /** @deprecated use X402_API_URL */
  FACILITATORS_API_URL?: string;
}

declare global {
  interface Window {
    _env_?: RuntimeEnv;
  }
}

const env: RuntimeEnv = window._env_ ?? {};

/**
 * The production backend: the x402 server of x402-api. Used when config.js
 * does not set X402_API_URL (e.g. the IPFS build, which ships without it).
 */
export const DEFAULT_X402_API_URL = 'https://x402-api.cp0x.com';

/**
 * Normalizes a configured backend URL to an absolute http(s) origin + optional
 * base path, without a trailing slash. Anything else (empty, relative, another
 * scheme) is rejected: the backend lives on its own host, so a relative URL
 * would silently resolve against the interface's domain and publish wrong
 * endpoint URLs.
 */
function absoluteBase(value: unknown): string | undefined {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('scheme');
    return `${url.origin}${url.pathname}`.replace(/\/+$/, '');
  } catch {
    console.warn(`config.js: ignoring "${raw}" — the API URL must be absolute (https://host)`);
    return undefined;
  }
}

/**
 * Public base URL of the x402-api backend (its x402 server), e.g.
 * https://x402-api.cp0x.com. The single source for everything the interface
 * reads from the backend — /openapi.json, /api/v1/free/... — and the base of
 * every endpoint URL the Services page shows to people and agents.
 */
export const x402ApiUrl =
  absoluteBase(env.X402_API_URL) ?? absoluteBase(env.CP0X_SERVICES_API_URL) ?? DEFAULT_X402_API_URL;

/** Base URL of the facilitator registry proxy; the same backend unless overridden (legacy key). */
export const facilitatorsApiUrl = absoluteBase(env.FACILITATORS_API_URL) ?? x402ApiUrl;
