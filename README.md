# x402-cp0x-com

Live at [x402.cp0x.com](https://x402.cp0x.com/).

Web interface for the **x402** machine-payments ecosystem, by [cp0x](https://cp0x.com).

The app lets you:

- **Facilitators** (home) — browse the known x402 facilitators, check their health, and search paid services across all of them or drill into a single facilitator's catalog.
- **Services** (`/services`) — cp0x's own paid endpoints (x402 for now), rendered from the backend's OpenAPI 3.0 spec (`/openapi.json`) with prices, parameters and curl examples; searchable (`?q=`), deep-linkable (`#<id>`), and published as schema.org JSON-LD so agents can find them.
- **Reports** — read research on the x402 marketplace; each report is a page with an in-page table of contents and available in multiple languages (EN / RU).

## Stack

- Vue 3 + TypeScript
- Vite 6
- vue-router (history mode; hash mode for the IPFS build)
- SCSS
- `markdown-it` (+ `markdown-it-anchor`) for rendering reports

## Development

Run both services — the backend first, then the interface:

```sh
# 1. backend (../x402-api): starts the key :8080, x402 :8081 and mpp :8082 servers
cd ../x402-api && cp -n .env.example .env && make run MODE=all

# 2. interface
cd ../x402-cp0x-com
cp -n public/example-config.js public/config.js   # then set X402_API_URL: 'http://localhost:8081'
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check (vue-tsc) + production build to dist/
```

The interface only needs the backend's **x402 server** (`:8081`; `make run MODE=x402` is enough):
it serves the free group (`/api/v1/free/...`), the paid endpoints (`/api/v1/x402/...`),
`/openapi.json` and `/swagger/`. The browser calls it directly — there is no API proxy in Vite
or nginx; the backend's CORS always allows `localhost` and the `cp0x.com` domains.

## Runtime config

Config is loaded in the browser from `public/config.js` (via `<script src="/config.js">` in `index.html`), **not** through `import.meta.env`. This lets the config be mounted in Docker without rebuilding the image.

```js
// public/config.js
window._env_ = {
  X402_API_URL: 'https://x402-api.cp0x.com',  // public URL of the x402-api backend (x402 server)
};
```

`X402_API_URL` is the **single source of the backend address**. The interface (x402.cp0x.com)
and the API (x402-api.cp0x.com) live on different hosts, so every backend URL is built from it
and never from the page's own origin:

- data: `${X402_API_URL}/openapi.json`, `${X402_API_URL}/api/v1/free/...`;
- endpoint URLs on the Services page: the spec's `servers[0].url` (x402-api publishes `/`)
  resolved against the spec's location, as OpenAPI defines — i.e. `${X402_API_URL}/api/v1/x402/...`.

The value must be absolute (`https://host[/base-path]`); empty, missing or relative values fall
back to `https://x402-api.cp0x.com` (also what the IPFS build, which has no `config.js`, uses).
The old keys `CP0X_SERVICES_API_URL` / `FACILITATORS_API_URL` are still read as fallbacks.

Access from code via `@/config`:

```ts
import { x402ApiUrl } from '@/config';
```

For a new environment, copy `public/example-config.js` → `public/config.js` and fill in the value
(`public/config_prod.js` is the production one). In Docker this file is mounted over the built bundle.

## Backend

The interface expects the **x402 server** of an **x402-api** backend (see `../x402-api`, port `8081` locally,
`https://x402-api.cp0x.com` in production) exposing:

- `GET /api/v1/free/facilitators` — the facilitator list
- `GET /api/v1/free/facilitators/{id}/resources` — a facilitator's discovery catalog (proxied)
- `GET /api/v1/free/facilitators/{id}/search` — semantic search across a facilitator
- `GET /openapi.json` — the OpenAPI 3.0 spec of the paid `/api/v1/x402/...` endpoints with prices (`x-price`); the Services page is built from it
- `GET /api/v1/free/cp0x-resources` — Bazaar names, tags and discovery descriptions of the paid endpoints (optional enrichment of the Services page)

## Agent discovery

The static files below hardcode the production hosts (`x402.cp0x.com`, `x402-api.cp0x.com`) —
update them together with `config_prod.js` if a host changes. Besides the rendered page, agents that don't run JavaScript can find the services through:

- `index.html` — `<link rel="service-desc">` (RFC 8631) to the OpenAPI spec, `rel="api-catalog"`, `llms.txt`, and a `<noscript>` block with the links
- `public/llms.txt` — what the API is, how to pay, links to the spec and catalog
- `public/.well-known/api-catalog` — RFC 9727 linkset (served as `application/linkset+json` by `nginx.conf`)
- `/services` — schema.org `ItemList` of `WebAPI` entries injected as JSON-LD once the spec is loaded

## Facilitator snapshots & report pipeline

- `scripts/facilitators/` — download every facilitator's discovery catalog, normalise and digest it
  (`scripts/facilitators/run-all.sh <date> [<prev-date>]`); see its README.
- `prompts/` — prompts for writing the reports from the digests with an AI coding agent.
- `docs/facilitators-landscape.md` — which facilitators expose discovery, which need a key, which are down.
- `data/facilitators/<date>/digest/` — committed digests; raw dumps are gitignored.

## Docker

```sh
docker compose up -d --build
```

This builds the SPA into an nginx image and serves it on port **8084** as the `pi-x402-interface` container. `public/config.js` is mounted read-only so it can change without a rebuild, and the browser calls the backend at `X402_API_URL` directly (nginx only serves static files). See `docker-compose.yml` and `nginx.conf`.

## Structure

- `src/views/` — pages: `FacilitatorsView`, `FacilitatorDetailView`, `ServicesView`, `ReportsView`, `ReportDetailView`
- `src/facilitators/` — facilitator discovery API client, types and helpers
- `src/services/` — the Services page catalog: OpenAPI client/parser, types, JSON-LD
- `src/cp0x/` — client and types for the cp0x resources endpoint
- `src/reports/` — report registry + markdown content (`content/*.md`) and the markdown renderer
- `src/components/` — reusable components (`AppBar`, `Logo`, facilitator resource cards/rows)
- `src/config.ts` — typed accessor for `window._env_`
- `src/router/` — route definitions
- `public/config.js` — runtime config (replaced at deploy time)
