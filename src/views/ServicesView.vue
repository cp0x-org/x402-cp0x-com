<template>
  <div class="services-page">
    <div class="services-page__container">
      <header class="services-page__hero">
        <h1 class="services-page__title">cp0x services</h1>
        <p class="services-page__lead">
          Paid DeFi data APIs by cp0x for people and AI agents. Every service is a plain HTTP endpoint
          priced per request: call it, get a <code>402 Payment Required</code> challenge, pay with a signed
          USDC authorization and get the data back. No API key, no signup.
        </p>

        <div class="services-page__protocols" role="tablist" aria-label="Payment protocol">
          <button
            v-for="p in PROTOCOLS"
            :key="p.id"
            type="button"
            role="tab"
            class="services-page__protocol"
            :class="{ 'is-active': protocol === p.id }"
            :aria-selected="protocol === p.id"
            @click="protocol = p.id"
          >{{ p.label }}</button>
        </div>
      </header>

      <section class="agents-panel" aria-labelledby="agents-panel-title">
        <div class="agents-panel__head">
          <IconRobot :size="22" />
          <h2 id="agents-panel-title" class="agents-panel__title">For AI agents</h2>
        </div>
        <p class="agents-panel__text">
          The catalog below is rendered from the API's OpenAPI 3.0 document. Every paid operation there
          carries its price in <code>x-price</code> and <code>x-payment-info</code>; the
          <code>PAYMENT-REQUIRED</code> header of the 402 response is authoritative. Point your agent at
          the spec:
        </p>
        <ul class="agents-panel__links">
          <li v-for="link in agentLinks" :key="link.href" class="agents-panel__link">
            <span class="agents-panel__label">{{ link.label }}</span>
            <a :href="link.href" target="_blank" rel="noopener" :type="link.type">{{ link.href }}</a>
            <button
              type="button"
              class="copy-btn"
              :aria-label="`Copy ${link.label} URL`"
              @click="copy(link.href)"
            >
              <IconCheck v-if="copied === link.href" :size="15" />
              <IconCopy v-else :size="15" />
            </button>
          </li>
        </ul>
      </section>

      <section class="services-page__section">
        <p v-if="loading" class="services-page__loading">Loading services…</p>

        <div v-else-if="error" class="services-page__error">
          <p>Could not load the OpenAPI spec from <code>{{ specUrl }}</code>: {{ error }}.</p>
          <button type="button" class="services-page__retry" @click="load">Retry</button>
        </div>

        <template v-else-if="catalog">
          <dl class="services-page__stats">
            <div class="stat">
              <dt>Paid endpoints</dt>
              <dd>{{ catalog.paid.length }}</dd>
            </div>
            <div v-if="priceRange" class="stat">
              <dt>Price per call</dt>
              <dd>{{ priceRange }}</dd>
            </div>
            <div v-if="paymentNetwork" class="stat">
              <dt>Network</dt>
              <dd>{{ paymentNetwork }}</dd>
            </div>
            <div class="stat">
              <dt>Protocol</dt>
              <dd>{{ catalog.protocol }}</dd>
            </div>
          </dl>

          <div class="services-page__toolbar">
            <label class="search">
              <IconSearch :size="17" class="search__icon" />
              <input
                v-model="query"
                type="search"
                class="search__input"
                placeholder="Search services: yield, liquidation, sanctions, funding…"
                aria-label="Search services"
              />
              <button v-if="query" type="button" class="search__clear" aria-label="Clear search" @click="query = ''">
                <IconX :size="15" />
              </button>
            </label>

            <div class="chips" role="group" aria-label="Filter by provider">
              <button
                type="button"
                class="chip"
                :class="{ 'is-active': !provider }"
                @click="provider = ''"
              >all <span class="chip__count">{{ catalog.paid.length }}</span></button>
              <button
                v-for="p in providers"
                :key="p.name"
                type="button"
                class="chip"
                :class="{ 'is-active': provider === p.name }"
                @click="provider = provider === p.name ? '' : p.name"
              >{{ p.name }} <span class="chip__count">{{ p.count }}</span></button>
            </div>
          </div>

          <p class="services-page__count">
            {{ filtered.length }} of {{ catalog.paid.length }} services
          </p>

          <p v-if="!filtered.length" class="services-page__empty">
            No services match “{{ query }}”.
          </p>

          <div class="services-page__list">
            <article
              v-for="op in filtered"
              :id="op.id"
              :key="op.method + op.path"
              class="service"
              :class="{ 'is-target': route.hash === `#${op.id}` }"
            >
              <div class="service__head">
                <h2 class="service__name">
                  <a :href="`#${op.id}`" class="service__anchor">{{ op.name }}</a>
                </h2>
                <span v-if="op.price" class="service__price" :title="priceTitle(op)">
                  {{ formatPrice(op.price) }}<span class="service__per"> / call</span>
                </span>
              </div>

              <div class="service__endpoint">
                <span class="service__method">{{ op.method }}</span>
                <code class="service__url">{{ op.url }}</code>
                <button
                  type="button"
                  class="copy-btn"
                  aria-label="Copy endpoint URL"
                  @click="copy(op.url)"
                >
                  <IconCheck v-if="copied === op.url" :size="15" />
                  <IconCopy v-else :size="15" />
                </button>
              </div>

              <p v-if="op.discoveryDescription || op.description" class="service__desc">
                {{ op.discoveryDescription ?? op.description }}
              </p>

              <div class="service__meta">
                <span class="service__badge">{{ op.provider }}</span>
                <span v-if="op.group !== op.provider" class="service__badge">{{ op.group }}</span>
                <span v-for="tag in op.tags" :key="tag" class="service__tag">{{ tag }}</span>
              </div>

              <details class="service__details">
                <summary>
                  Parameters &amp; usage
                  <span class="service__details-count">{{ op.params.length }} param{{ op.params.length === 1 ? '' : 's' }}</span>
                </summary>
                <div class="service__details-body">
                  <p v-if="op.discoveryDescription && op.description" class="service__tech">
                    {{ op.description }}
                  </p>

                  <table v-if="op.params.length" class="params">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>In</th>
                        <th>Type</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="param in op.params" :key="param.in + param.name">
                        <td>
                          <code>{{ param.name }}</code>
                          <span v-if="param.required" class="params__req" title="required">*</span>
                        </td>
                        <td>{{ param.in }}</td>
                        <td>{{ param.type ?? '—' }}</td>
                        <td>{{ param.description ?? '' }}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div class="service__example">
                    <div class="service__example-head">
                      <span>First call — returns the 402 challenge</span>
                      <button
                        type="button"
                        class="copy-btn"
                        aria-label="Copy curl command"
                        @click="copy(curlExample(op))"
                      >
                        <IconCheck v-if="copied === curlExample(op)" :size="15" />
                        <IconCopy v-else :size="15" />
                      </button>
                    </div>
                    <pre><code>{{ curlExample(op) }}</code></pre>
                  </div>

                  <dl v-if="op.price" class="service__payment">
                    <div v-if="op.price.scheme"><dt>Scheme</dt><dd>{{ op.price.scheme }}</dd></div>
                    <div v-if="op.price.network">
                      <dt>Network</dt>
                      <dd>{{ op.price.networkName ?? op.price.network }} <code>{{ op.price.network }}</code></dd>
                    </div>
                    <div v-if="op.price.asset"><dt>Asset</dt><dd><code>{{ op.price.asset }}</code></dd></div>
                    <div v-if="op.price.amount">
                      <dt>Amount</dt>
                      <dd><code>{{ op.price.amount }}</code> atomic units<template v-if="op.price.decimals !== undefined"> ({{ op.price.decimals }} decimals)</template></dd>
                    </div>
                    <div v-if="op.price.payTo"><dt>Pay to</dt><dd><code>{{ op.price.payTo }}</code></dd></div>
                  </dl>
                </div>
              </details>
            </article>
          </div>

          <section v-if="catalog.free.length" class="free" aria-labelledby="free-title">
            <h2 id="free-title" class="free__title">Free endpoints</h2>
            <p class="free__lead">No payment or authentication — discovery helpers served by the same API.</p>
            <ul class="free__list">
              <li v-for="op in catalog.free" :key="op.method + op.path" class="free__item">
                <span class="service__method">{{ op.method }}</span>
                <a v-if="!op.url.includes('{')" :href="op.url" target="_blank" rel="noopener" class="free__url">{{ op.url }}</a>
                <code v-else class="free__url">{{ op.url }}</code>
                <span v-if="op.summary" class="free__summary">{{ op.summary }}</span>
              </li>
            </ul>
          </section>
        </template>
      </section>
    </div>

    <section class="services-page__footer">
      <FooterSection />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { IconCheck, IconCopy, IconRobot, IconSearch, IconX } from '@tabler/icons-vue';
import FooterSection from '@/sections/FooterSection.vue';
import { errorMessage } from '@/facilitators/useFacilitatorSearch';
import { catalogUrl, curlExample, fetchServicesCatalog, formatPrice, openApiUrl, swaggerUrl } from '@/services/api';
import { clearServicesJsonLd, setServicesJsonLd } from '@/services/structuredData';
import type { ServiceOperation, ServiceProtocol, ServicesCatalog } from '@/services/types';

const PROTOCOLS: { id: ServiceProtocol; label: string }[] = [{ id: 'x402', label: 'x402' }];

const PAGE_TITLE = 'cp0x services — paid x402 DeFi data APIs';

const route = useRoute();
const router = useRouter();

const protocol = ref<ServiceProtocol>('x402');
const catalog = ref<ServicesCatalog | null>(null);
const loading = ref(true);
const error = ref('');
const query = ref(typeof route.query.q === 'string' ? route.query.q : '');
const provider = ref(typeof route.query.provider === 'string' ? route.query.provider : '');
const copied = ref('');

const specUrl = openApiUrl();

const agentLinks = [
  { label: 'OpenAPI 3.0', href: specUrl, type: 'application/json' },
  { label: 'Swagger UI', href: swaggerUrl(), type: 'text/html' },
  { label: 'Bazaar catalog', href: catalogUrl(), type: 'application/json' },
  { label: 'llms.txt', href: `${window.location.origin}/llms.txt`, type: 'text/plain' },
];

const providers = computed(() => {
  const counts = new Map<string, number>();
  for (const op of catalog.value?.paid ?? []) counts.set(op.provider, (counts.get(op.provider) ?? 0) + 1);
  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
});

function haystack(op: ServiceOperation): string {
  return [
    op.name,
    op.summary,
    op.description,
    op.discoveryDescription,
    op.path,
    op.provider,
    op.group,
    ...op.tags,
    ...op.params.map((p) => p.name),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

const filtered = computed(() => {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
  return (catalog.value?.paid ?? []).filter((op) => {
    if (provider.value && op.provider !== provider.value) return false;
    if (!words.length) return true;
    const text = haystack(op);
    return words.every((w) => text.includes(w));
  });
});

const priceRange = computed(() => {
  const prices = (catalog.value?.paid ?? []).flatMap((op) => (op.price ? [op.price] : []));
  if (!prices.length) return '';
  const values = prices.map((p) => Number(p.price)).filter(Number.isFinite);
  const symbol = prices[0].symbol;
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? `${min} ${symbol}` : `${min}–${max} ${symbol}`;
});

const paymentNetwork = computed(() => {
  const price = catalog.value?.paid.find((op) => op.price)?.price;
  return price?.networkName ?? price?.network ?? '';
});

function priceTitle(op: ServiceOperation): string {
  const p = op.price;
  if (!p) return '';
  return [p.scheme, p.networkName ?? p.network].filter(Boolean).join(' · ');
}

// Keep ?q= and ?provider= in the URL so a filtered view can be shared or
// opened directly by an agent (e.g. /services?q=yield).
watch([query, provider], ([q, p]) => {
  const next = { ...route.query, q: q || undefined, provider: p || undefined };
  router.replace({ query: next, hash: route.hash });
});

let copiedTimer: ReturnType<typeof setTimeout> | undefined;
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    copied.value = text;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (copied.value = ''), 1500);
  } catch {
    /* clipboard unavailable (insecure context) — nothing to do */
  }
}

async function load() {
  loading.value = true;
  error.value = '';
  try {
    catalog.value = await fetchServicesCatalog(protocol.value);
    setServicesJsonLd(catalog.value, window.location.origin + route.path);
    // Deep link to one service (#morpho-markets): scroll once it is rendered.
    if (route.hash) {
      await nextTick();
      document.getElementById(route.hash.slice(1))?.scrollIntoView({ block: 'start' });
    }
  } catch (err) {
    error.value = errorMessage(err);
  } finally {
    loading.value = false;
  }
}

watch(protocol, load);

const previousTitle = document.title;
onMounted(() => {
  document.title = PAGE_TITLE;
  load();
});

onUnmounted(() => {
  document.title = previousTitle;
  clearTimeout(copiedTimer);
  clearServicesJsonLd();
});
</script>

<style scoped lang="scss">
@use '@/scss/vars' as *;

$green: #3ecf6a;

.services-page {
  min-height: 100vh;
  background: $background-dark;
  padding-top: 90px;

  @media screen and (max-width: 960px) {
    padding-top: 70px;
  }

  &__container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 56px 32px 96px;
    box-sizing: border-box;

    @media screen and (max-width: 960px) {
      padding: 32px 16px 80px;
    }
  }

  &__hero {
    margin-bottom: 32px;
  }

  &__title {
    font-size: 44px;
    font-weight: 700;
    margin: 0 0 20px;
    color: $color-font-white;
    line-height: 1.15;

    @media (max-width: 600px) {
      font-size: 32px;
    }
  }

  &__lead {
    font-size: 17px;
    color: $color-font-white2;
    line-height: 1.65;
    margin: 0 0 24px;
    max-width: 760px;
  }

  &__protocols {
    display: inline-flex;
    border: 1px solid $border-color;
    border-radius: 8px;
    overflow: hidden;
  }

  &__protocol {
    background: $background-color;
    border: none;
    color: #888;
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    padding: 7px 18px;
    cursor: pointer;

    & + & {
      border-left: 1px solid $border-color;
    }

    &.is-active {
      background: $color-cp0x;
      color: $color-font-dark;
    }
  }

  &__section {
    margin-bottom: 48px;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
    margin: 0 0 28px;
  }

  &__toolbar {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 14px;
  }

  &__count {
    margin: 0 0 14px;
    color: #888;
    font-size: 13px;
    font-family: 'Space Mono', monospace;
  }

  &__loading,
  &__empty {
    margin: 0;
    padding: 32px;
    text-align: center;
    color: #888;
    font-size: 14px;
  }

  &__empty {
    background: $background-color;
    border: 1px dashed $border-color;
    border-radius: 12px;
  }

  &__error {
    padding: 24px;
    background: $background-color;
    border: 1px solid rgba(224, 85, 85, 0.5);
    border-radius: 12px;
    color: #e08585;
    font-size: 14px;

    p {
      margin: 0 0 14px;
      overflow-wrap: anywhere;
    }
  }

  &__retry {
    background: transparent;
    border: 1px solid $border-color-hover;
    border-radius: 8px;
    color: $color-font-white;
    padding: 8px 20px;
    font-size: 13px;
    cursor: pointer;

    &:hover {
      border-color: $color-cp0x;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  code {
    font-family: 'Space Mono', monospace;
    font-size: 0.9em;
  }
}

.stat {
  background: $background-color;
  border: 1px solid $border-color;
  border-radius: 10px;
  padding: 14px 18px;

  dt {
    color: #888;
    font-size: 12px;
    margin-bottom: 4px;
  }

  dd {
    margin: 0;
    color: $color-font-white;
    font-family: 'Space Mono', monospace;
    font-size: 18px;
  }
}

.agents-panel {
  background: $background-color;
  border: 1px solid $border-color;
  border-left: 3px solid $color-cp0x;
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 36px;

  &__head {
    display: flex;
    align-items: center;
    gap: 10px;
    color: $color-cp0x;
    margin-bottom: 10px;
  }

  &__title {
    margin: 0;
    font-size: 18px;
    color: $color-font-white;
  }

  &__text {
    margin: 0 0 14px;
    color: #b8b8b8;
    font-size: 14px;
    line-height: 1.6;
  }

  &__links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;

    a {
      color: $color-cp0x;
      text-decoration: none;
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      overflow-wrap: anywhere;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  &__label {
    flex-shrink: 0;
    width: 120px;
    color: #888;
    font-size: 13px;
  }
}

.copy-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  color: #888;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;

  &:hover {
    color: $color-font-white;
    border-color: $border-color;
  }
}

.search {
  position: relative;
  display: flex;
  align-items: center;

  &__icon {
    position: absolute;
    left: 14px;
    color: #777;
    pointer-events: none;
  }

  &__input {
    flex: 1;
    background: $background-color;
    border: 1px solid $border-color;
    border-radius: 8px;
    color: $color-font-white;
    font-size: 15px;
    padding: 12px 40px 12px 40px;
    outline: none;
    transition: border-color 0.15s;

    &::placeholder {
      color: #777;
    }

    &:focus {
      border-color: $color-cp0x;
    }

    &::-webkit-search-cancel-button {
      display: none;
    }
  }

  &__clear {
    position: absolute;
    right: 8px;
    display: inline-flex;
    background: transparent;
    border: none;
    color: #888;
    cursor: pointer;
    padding: 6px;

    &:hover {
      color: $color-font-white;
    }
  }
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  background: $background-color;
  border: 1px solid $border-color;
  border-radius: 999px;
  color: #bbb;
  font-family: 'Space Mono', monospace;
  font-size: 12px;
  padding: 4px 12px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;

  &:hover {
    border-color: $border-color-hover;
    color: $color-font-white;
  }

  &.is-active {
    border-color: $color-cp0x;
    color: $color-cp0x;
  }

  &__count {
    color: #777;
    margin-left: 4px;
  }
}

.service {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: $background-color;
  border: 1px solid $border-color;
  border-radius: 12px;
  padding: 20px 24px;
  scroll-margin-top: 110px;
  transition: border-color 0.15s;

  &:hover,
  &.is-target {
    border-color: $border-color-hover;
  }

  &.is-target {
    border-color: $color-cp0x;
  }

  &__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  &__name {
    margin: 0;
    font-size: 18px;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  &__anchor {
    color: $color-font-white;
    text-decoration: none;

    &:hover {
      color: $color-cp0x;
    }
  }

  &__price {
    flex-shrink: 0;
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    color: $green;
    border: 1px solid $border-color;
    border-radius: 999px;
    padding: 3px 12px;
    background: $background-dark;
    white-space: nowrap;
  }

  &__per {
    color: #777;
  }

  &__endpoint {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    background: $background-dark;
    border-radius: 8px;
    padding: 6px 6px 6px 10px;
  }

  &__method {
    flex-shrink: 0;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: $green;
    letter-spacing: 0.05em;
  }

  &__url {
    flex: 1;
    min-width: 0;
    color: $color-cp0x;
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  &__desc {
    margin: 0;
    color: #c4c4c4;
    font-size: 14px;
    line-height: 1.6;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__badge {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: $color-cp0x;
    border: 1px solid $border-color;
    border-radius: 4px;
    padding: 2px 7px;
    background: $background-dark;
  }

  &__tag {
    font-size: 11px;
    color: #aaa;
    background: $background-dark;
    border-radius: 4px;
    padding: 2px 8px;
  }

  &__details {
    border-top: 1px solid $border-color-light;
    padding-top: 10px;

    summary {
      cursor: pointer;
      color: #aaa;
      font-size: 13px;
      user-select: none;

      &:hover {
        color: $color-font-white;
      }
    }
  }

  &__details-count {
    color: #777;
    margin-left: 6px;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
  }

  &__details-body {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-top: 14px;
  }

  &__tech {
    margin: 0;
    color: #aaa;
    font-size: 13px;
    line-height: 1.6;
  }

  &__example {
    background: $background-dark;
    border-radius: 8px;
    padding: 10px 14px;

    pre {
      margin: 6px 0 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      color: $color-font-white2;
      font-size: 13px;
    }
  }

  &__example-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #888;
    font-size: 12px;
  }

  &__payment {
    margin: 0;
    display: grid;
    gap: 6px;
    font-size: 13px;

    div {
      display: flex;
      gap: 12px;
      min-width: 0;
    }

    dt {
      flex-shrink: 0;
      width: 80px;
      color: #888;
    }

    dd {
      margin: 0;
      color: #c4c4c4;
      overflow-wrap: anywhere;
    }
  }
}

.params {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;

  th {
    text-align: left;
    color: #888;
    font-weight: 400;
    padding: 6px 10px 6px 0;
    border-bottom: 1px solid $border-color;
  }

  td {
    vertical-align: top;
    color: #c4c4c4;
    padding: 7px 10px 7px 0;
    border-bottom: 1px solid $border-color-light;
    line-height: 1.5;
  }

  td:first-child {
    white-space: nowrap;
  }

  code {
    color: $color-font-white;
  }

  &__req {
    color: #e08585;
    margin-left: 2px;
  }

  @media (max-width: 600px) {
    th:nth-child(2),
    td:nth-child(2) {
      display: none;
    }
  }
}

.free {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid $border-color-light;

  &__title {
    margin: 0 0 6px;
    font-size: 22px;
    color: $color-font-white;
  }

  &__lead {
    margin: 0 0 16px;
    color: #888;
    font-size: 14px;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__item {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 10px;
    font-size: 13px;
  }

  &__url {
    color: $color-cp0x;
    text-decoration: none;
    font-family: 'Space Mono', monospace;
    overflow-wrap: anywhere;

    &:hover {
      text-decoration: underline;
    }
  }

  &__summary {
    color: #888;
  }
}

.services-page__footer {
  background: $background-dark;
}
</style>
