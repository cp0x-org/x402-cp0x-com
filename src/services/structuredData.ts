// schema.org JSON-LD for the services page, so crawlers and AI agents that
// read the rendered DOM get the catalog as structured data: one WebAPI per
// paid endpoint with its URL, price and a link to the OpenAPI document.

import { formatPrice } from './api';
import type { ServicesCatalog } from './types';

const SCRIPT_ID = 'cp0x-services-jsonld';

function buildJsonLd(catalog: ServicesCatalog, pageUrl: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `cp0x ${catalog.protocol} services`,
    description:
      `Paid HTTP data APIs by cp0x, payable per request over the ${catalog.protocol} protocol. ` +
      `Machine-readable spec: ${catalog.specUrl}`,
    url: pageUrl,
    numberOfItems: catalog.paid.length,
    itemListElement: catalog.paid.map((op, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebAPI',
        name: op.name,
        description: op.discoveryDescription ?? op.description ?? op.summary,
        url: op.url,
        identifier: `${op.method} ${op.path}`,
        keywords: op.tags.join(', ') || undefined,
        documentation: catalog.specUrl,
        provider: { '@type': 'Organization', name: 'cp0x', url: 'https://cp0x.com' },
        offers: op.price
          ? {
              '@type': 'Offer',
              price: op.price.price,
              priceCurrency: op.price.symbol || undefined,
              description: `${formatPrice(op.price)} per request via ${catalog.protocol}` +
                (op.price.networkName ? ` on ${op.price.networkName}` : ''),
            }
          : undefined,
      },
    })),
  };
}

/** Puts (or replaces) the page's JSON-LD block in <head>. */
export function setServicesJsonLd(catalog: ServicesCatalog, pageUrl: string): void {
  let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(buildJsonLd(catalog, pageUrl));
}

/** Removes the JSON-LD block when the page is left. */
export function clearServicesJsonLd(): void {
  document.getElementById(SCRIPT_ID)?.remove();
}
