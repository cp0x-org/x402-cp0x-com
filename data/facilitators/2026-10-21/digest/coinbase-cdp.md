# coinbase-cdp — discovery digest 2026-10-21

Listings: **28,428** (unique resources 28,428, duplicates 0, unique hosts 2,711). Activity metrics: yes.

## Shape

- x402Version: 2 (28,228), 1 (200)
- type: http (28,276), mcp (152)
- method: GET (15,669), POST (12,607), unknown (152)
- scheme: exact (28,320), upto (107), batch-settlement (1)
- multi-network listings: 13703

## Networks

| network | name | count |
|---|---|---|
| eip155:8453 | Base | 28,148 |
| solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp | Solana | 11,210 |
| eip155:137 | Polygon | 7,417 |
| eip155:42161 | Arbitrum | 5,878 |
| xrpl:0 | Xrpl | 1,856 |
| eip155:143 | Monad | 1,851 |
| eip155:84532 | Base Sepolia | 1,561 |
| eip155:480 | Chain 480 | 1,328 |
| eip155:10 | Optimism | 1,260 |
| eip155:5042 | Chain 5042 | 1,012 |
| eip155:56 | BNB Chain | 933 |
| eip155:4663 | Chain 4663 | 900 |
| algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73ktiC1qzkkit8= | Algorand | 892 |
| eip155:196 | Chain 196 | 884 |
| eip155:999 | Chain 999 | 841 |

## Assets

| asset | count |
|---|---|
| USD Coin | 27,558 |
| USDC | 805 |
| Palmyr | 29 |
| GatewayWalletBatched | 24 |
| JPY Coin | 7 |
| USD₮0 | 4 |
| United Stables | 1 |

## Price (USD per call)

- with parseable USD price: 28,420 (free/zero: 0)
- median $0.01, p90 $0.06, max $1000

| bucket | count |
|---|---|
| <$0.001 | 2 |
| $0.001–0.01 | 10,827 |
| $0.01–0.1 | 15,123 |
| $0.1–1 | 2,146 |
| $1–10 | 287 |
| ≥$10 | 35 |

Most expensive:

| resource | price | calls30d |
|---|---|---|
| https://api.bitrefill.com/x402/invoice/pay | $1000 | 62 |
| https://mudko.com/api/x402/purchase | $450 | 1 |
| https://mudko.com/api/x402/bazaar-keepalive | $190 | 1 |
| https://mondoir.art/agent-commerce/v1/pay | $172.5 | 1 |
| https://laso.finance/order-intl-card | $100 | 2 |
| https://mudko.com/api/x402/bazaar-listing | $99 | 1 |
| https://gift-by-crypto-agent.kitano787.workers.dev/v1/egift/amazon-jp/10000 | $66.67 | 3 |
| https://lumierepaycheck.org/v1/plans/business | $49 | 2 |
| https://enrich-api.interzoid.com/enrich | $35 | 2 |
| https://store-production-8add.up.railway.app/v1/report/agent-buyers | $29 | 1 |

## Freshness (lastUpdated)

| age | count |
|---|---|
| ≤1d | 3,499 |
| 1–7d | 10,736 |
| 7–30d | 14,117 |
| 30–90d | 62 |
| >90d | 14 |
| none | 0 |

range: 2026-05-16T00:36:05.491Z … 2026-10-21T19:35:16.541Z

## Listing quality

- withDescription: 28,314
- medianDescriptionLength: 209
- descriptionOver300: 8,796
- withTags: 19,421
- withServiceName: 18,675
- withBazaarExtension: 28,428
- withInputSchema: 28,428

## Activity (30-day metrics from the catalog)

- active (calls30d > 0): 28,368 (99.8%)
- payers ≥ 6: 1,001; ≥ 21: 228; > 100: 46; > 500: 1
- Σ calls30d: 824,832; Σ payers30d (not deduplicated across resources): 77,213
- estimated revenue 30d (price × calls): $88,609.77
- active segment (payers30d >= 5 or calls30d >= 20): 2,428
- farm suspects (payers ≥ 50 and calls/payers < 1.2): 53 resources, 7,195 payers, 7,364 calls; hosts: api.onesource.io (46), www.api-xpay.com (3), tick.hugen.tokyo (2), api.oblique.markets (1), api.run402.com (1)

lastCalledAt age:

| age | count |
|---|---|
| ≤1d | 3,495 |
| 1–7d | 10,757 |
| 7–30d | 14,161 |
| 30–90d | 15 |
| >90d | 0 |
| none | 0 |

Prices of active resources:

| bucket | count |
|---|---|
| $0.001–0.01 | 10,801 |
| $0.01–0.1 | 15,090 |
| $0.1–1 | 2,145 |
| ≥$1 | 322 |

### Top hosts by unique payers (30d)

| host | listings | payers30d | calls30d | est. revenue | median price |
|---|---|---|---|---|---|
| api.onesource.io | 70 | 7,825 | 8,318 | $69.07 | $0.02 |
| saylorinnovations.com | 1,568 | 2,825 | 3,991 | $40.39 | $0.01 |
| www.ax1.vc | 1 | 2,708 | 243,580 | $4,871.6 | $0.02 |
| www.api-xpay.com | 14 | 2,463 | 62,997 | $7,761.66 | $0.005 |
| agent402.tools | 613 | 2,073 | 11,631 | $115.9 | $0.003 |
| api.vextorium.com | 463 | 1,671 | 2,168 | $7.64 | $0.003 |
| api.x402node.dev | 372 | 1,423 | 3,435 | $70.94 | $0.005 |
| blockrun.ai | 108 | 1,266 | 103,334 | $557.35 | $0.0085 |
| agentshelf.syntexa.ch | 1,236 | 1,236 | 1,296 | $6.69 | $0.005 |
| cloud.trycorpus.ai | 29 | 1,075 | 1,098 | $235.96 | $0.05 |
| x402.ottoai.services | 75 | 755 | 2,724 | $16.9 | $0.002 |
| twin.unykorn.org | 375 | 734 | 981 | $5.83 | $0.003 |
| dns.intel.rallylive.ca | 694 | 694 | 694 | $12.34 | $0.01 |
| x402.orthogonal.com | 274 | 616 | 6,079 | $209.57 | $0.01 |
| market.datapackvibe.com | 545 | 590 | 852 | $8.52 | $0.01 |
| agent.pocket.network | 117 | 582 | 47,973 | $239.86 | $0.005 |
| pay.edge-agents.ai | 493 | 560 | 755 | $11.06 | $0.01 |
| api.loyalspark.online | 33 | 531 | 2,784 | $6.77 | $0.005 |
| tanod.dev | 248 | 521 | 542 | $2.55 | $0.002 |
| api.sitecheck-api.workers.dev | 221 | 465 | 543 | $1.76 | $0.002 |
| api.nansen.ai | 34 | 459 | 4,022 | $75.86 | $0.01 |
| agents.driftflight.com | 441 | 452 | 674 | $40.44 | $0.06 |
| stableenrich.dev | 15 | 422 | 28,827 | $760.32 | $0.03 |
| api.oblique.markets | 66 | 404 | 563 | $5.99 | $0.01 |
| api.myceliasignal.com | 205 | 404 | 1,282 | $93.57 | $0.05 |
| x402.asterpay.io | 20 | 383 | 477 | $14.03 | $0.01 |
| agents.daedalusdevelopmentgroup.com | 250 | 380 | 611 | $5.57 | $0.01 |
| tick.hugen.tokyo | 3 | 377 | 460 | $2.3 | $0.005 |
| agents.citiviewgroup.com | 205 | 371 | 394 | $2.34 | $0.005 |
| api.xynaptic.io | 148 | 365 | 673 | $19.22 | $0.02 |

### Top hosts by calls (30d)

| host | listings | payers30d | calls30d | est. revenue | median price |
|---|---|---|---|---|---|
| www.ax1.vc | 1 | 2,708 | 243,580 | $4,871.6 | $0.02 |
| blockrun.ai | 108 | 1,266 | 103,334 | $557.35 | $0.0085 |
| www.api-xpay.com | 14 | 2,463 | 62,997 | $7,761.66 | $0.005 |
| agent.pocket.network | 117 | 582 | 47,973 | $239.86 | $0.005 |
| x402.sniperx.fun | 10 | 50 | 34,624 | $690.62 | $0.02 |
| keyring-agent.blockchhub.link | 5 | 120 | 29,180 | $1,462.15 | $0.05 |
| stableenrich.dev | 15 | 422 | 28,827 | $760.32 | $0.03 |
| agents.chain.link | 3 | 5 | 25,938 | $195.6 | $0.002 |
| win.oneshotagent.com | 70 | 175 | 16,164 | $47.9 | $0.005 |
| agent402.tools | 613 | 2,073 | 11,631 | $115.9 | $0.003 |
| api.agents-trust.com | 1 | 26 | 8,353 | $83.53 | $0.01 |
| api.onesource.io | 70 | 7,825 | 8,318 | $69.07 | $0.02 |
| api.losbeto.xyz | 108 | 320 | 7,261 | $498.09 | $0.05 |
| api.solenrich.com | 50 | 168 | 6,815 | $93.23 | $0.01 |
| stabletravel.dev | 49 | 134 | 6,196 | $127.67 | $0.01 |
| api.exa.ai | 2 | 133 | 6,184 | $40.33 | $0.007 |
| x402.orthogonal.com | 274 | 616 | 6,079 | $209.57 | $0.01 |
| svm402.com | 10 | 28 | 5,910 | $59.23 | $0.01 |
| x402.twit.sh | 19 | 107 | 5,054 | $33.33 | $0.01 |
| api.gondola-ai.com | 3 | 17 | 4,496 | $44.96 | $0.01 |
| api.strale.io | 162 | 208 | 4,321 | $226.3 | $0.05 |
| api.nansen.ai | 34 | 459 | 4,022 | $75.86 | $0.01 |
| saylorinnovations.com | 1,568 | 2,825 | 3,991 | $40.39 | $0.01 |
| api.kadec0.xyz | 43 | 158 | 3,971 | $125.81 | $0.03 |
| api.x402node.dev | 372 | 1,423 | 3,435 | $70.94 | $0.005 |
| api.loyalspark.online | 33 | 531 | 2,784 | $6.77 | $0.005 |
| x402.ottoai.services | 75 | 755 | 2,724 | $16.9 | $0.002 |
| scry.solanahub.de | 10 | 18 | 2,365 | $21.74 | $0.03 |
| api.vextorium.com | 463 | 1,671 | 2,168 | $7.64 | $0.003 |
| x402-api.aubr.ai | 4 | 12 | 1,813 | $51.58 | $0.03 |

### Top hosts by estimated revenue (30d)

| host | listings | payers30d | calls30d | est. revenue | median price |
|---|---|---|---|---|---|
| api.bitrefill.com | 8 | 105 | 411 | $62,000.63 | $0.002 |
| www.api-xpay.com | 14 | 2,463 | 62,997 | $7,761.66 | $0.005 |
| www.ax1.vc | 1 | 2,708 | 243,580 | $4,871.6 | $0.02 |
| keyring-agent.blockchhub.link | 5 | 120 | 29,180 | $1,462.15 | $0.05 |
| laso.finance | 8 | 82 | 218 | $926.96 | $6.5 |
| stableenrich.dev | 15 | 422 | 28,827 | $760.32 | $0.03 |
| mudko.com | 7 | 8 | 8 | $744.95 | $5 |
| x402.sniperx.fun | 10 | 50 | 34,624 | $690.62 | $0.02 |
| blockrun.ai | 108 | 1,266 | 103,334 | $557.35 | $0.0085 |
| cheaptokens.ai | 1 | 23 | 514 | $514 | $1 |
| api.losbeto.xyz | 108 | 320 | 7,261 | $498.09 | $0.05 |
| api.integrityphase.com | 1 | 1 | 19 | $426.77 | $22.46 |
| gift-by-crypto-agent.kitano787.workers.dev | 3 | 5 | 13 | $280.04 | $20 |
| hubvibe-io.com | 70 | 104 | 709 | $267.48 | $0.1 |
| agent.pocket.network | 117 | 582 | 47,973 | $239.86 | $0.005 |
| cloud.trycorpus.ai | 29 | 1,075 | 1,098 | $235.96 | $0.05 |
| api.apify.com | 5 | 17 | 232 | $232 | $1 |
| api.strale.io | 162 | 208 | 4,321 | $226.3 | $0.05 |
| x402.orthogonal.com | 274 | 616 | 6,079 | $209.57 | $0.01 |
| agents.chain.link | 3 | 5 | 25,938 | $195.6 | $0.002 |
| mondoir.art | 1 | 1 | 1 | $172.5 | $172.5 |
| stabletravel.dev | 49 | 134 | 6,196 | $127.67 | $0.01 |
| api.kadec0.xyz | 43 | 158 | 3,971 | $125.81 | $0.03 |
| lumierepaycheck.org | 7 | 11 | 18 | $116.3 | $0.01 |
| agent402.tools | 613 | 2,073 | 11,631 | $115.9 | $0.003 |
| agi.apify.com | 1 | 33 | 111 | $111 | $1 |
| api.myceliasignal.com | 205 | 404 | 1,282 | $93.57 | $0.05 |
| api.solenrich.com | 50 | 168 | 6,815 | $93.23 | $0.01 |
| api.arkm.com | 6 | 29 | 317 | $88.8 | $0.4 |
| www.x402pulse.dev | 37 | 151 | 520 | $84.21 | $0.0028 |

### Top 50 resources by unique payers

| resource | payers | calls | price | last called | description |
|---|---|---|---|---|---|
| https://www.ax1.vc/api/dashboard/q-verdict/resource | 2708 | 243580 | $0.02 | 2026-10-21 | Send a Base token contract address, get an AI-written verdict: onchain metrics, a plain-language take, and a shareable verdict card. Entertainment, not trading advice. |
| https://api.onesource.io/api/chain/erc20-balance | 368 | 376 | $0.003 | 2026-10-21 | ERC20 token balance for any Ethereum wallet - USDC, USDT, DAI, or any token - via balanceOf (eth_call) on OneSource live Ethereum RPC |
| https://api.onesource.io/api/chain/block-number | 350 | 406 | $0.001 | 2026-10-21 | Latest Ethereum block height - current chain tip via eth_blockNumber |
| https://api.onesource.io/api/chain/live-balance | 302 | 302 | $0.003 | 2026-10-21 | Live wallet balance - native ETH plus up to 20 caller-supplied ERC20 tokens in one bounded RPC batch |
| https://blockrun.ai/api/v1/chat/completions | 287 | 85784 | $0.002 | 2026-10-21 | AI chat completions API - pay per request with USDC on Base |
| https://api.onesource.io/api/chain/contract/:address | 265 | 265 | $0.005 | 2026-10-21 | Best-effort contract introspection via batched RPC - bytecode presence, token metadata, and ERC20-like/ERC721/ERC1155 classification |
| https://api.onesource.io/api/chain/erc20-transfers | 253 | 257 | $0.005 | 2026-10-21 | ERC20 Transfer logs via eth_getLogs - raw Transfer events for a token or wallet |
| https://api.onesource.io/api/chain/ens/:input | 242 | 245 | $0.005 | 2026-10-21 | ENS resolve - turn a .eth name into an address, or an address into its primary .eth name, via eth_call on OneSource live Ethereum RPC |
| https://api.onesource.io/api/chain/total-supply | 241 | 241 | $0.003 | 2026-10-21 | Total supply of an ERC20 or ERC721 token contract via totalSupply (eth_call) |
| https://api.onesource.io/api/chain/network-info | 232 | 240 | $0.001 | 2026-10-21 | EVM network info - chain ID, block height, gas price, chain head age, and chain characteristics in one batched RPC call (eth_chainId + eth_blockNumber + eth_gasPrice + latest block header) |
| https://api.onesource.io/api/chain/nonce/:address | 232 | 232 | $0.003 | 2026-10-21 | Next transaction nonce for any Ethereum wallet via eth_getTransactionCount - how many txs it has sent |
| https://api.onesource.io/api/chain/block/:number | 229 | 232 | $0.003 | 2026-10-21 | Fetch an Ethereum block header and transaction hashes by number, tag, or hex via eth_getBlockByNumber |
| https://www.api-xpay.com/x402/ping | 226 | 7102 | $0.005 | 2026-10-21 | Health check ping |
| https://www.api-xpay.com/x402/uuid | 218 | 6873 | $0.005 | 2026-10-21 | Generate a random UUID v4 |
| https://www.api-xpay.com/x402/payment | 217 | 7050 | $0.005 | 2026-10-21 | Payment receipt with transaction details |
| https://www.api-xpay.com/x402/time | 217 | 6919 | $0.005 | 2026-10-21 | Current server time in UTC |
| https://www.api-xpay.com/x402/status | 216 | 6952 | $0.005 | 2026-10-21 | Service status and payment configuration |
| https://www.api-xpay.com/x402/quote | 214 | 6956 | $0.005 | 2026-10-21 | Payment quote with amount, asset, and merchant wallet |
| https://www.api-xpay.com/x402/ip | 213 | 6819 | $0.005 | 2026-10-21 | Return the requester IP address |
| https://www.api-xpay.com/x402/network | 212 | 6803 | $0.005 | 2026-10-21 | Base network and USDC payment metadata |
| https://www.api-xpay.com/x402/random | 212 | 6858 | $0.005 | 2026-10-21 | Generate a random integer and hex bytes |
| https://api.onesource.io/deepstate/v1/book/:book | 208 | 358 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Order-book snapshot for a market, bids descending and asks ascending, with live resting size per level. |
| https://api.onesource.io/deepstate/v1/stats/:book | 198 | 325 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Rolling 24h / 7d / 30d volume and price change for a market. |
| https://api.onesource.io/deepstate/v1/markets | 195 | 195 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Lists the markets this service serves with their token layout (base, quote, token0/token1, decimals). |
| https://api.onesource.io/deepstate/v1/candles/:book | 193 | 305 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. OHLCV candles for a market. |
| https://api.onesource.io/api/chain/tx/:hash | 185 | 185 | $0.008 | 2026-10-21 | Full Ethereum transaction details by hash via eth_getTransactionByHash - from, to, value, calldata, block |
| https://api.onesource.io/deepstate/v1/trades/:book | 183 | 183 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Trade tape for a market, newest first. |
| https://api.onesource.io/api/chain/events | 183 | 183 | $0.005 | 2026-10-21 | Query Ethereum contract event logs via eth_getLogs - filter by contract, topic, and block range |
| https://api.onesource.io/api/chain/chain-id | 177 | 188 | $0.001 | 2026-10-21 | Ethereum chain ID (EIP-155) via eth_chainId - confirm which chain a network is on |
| https://www.api-xpay.com/x402/rewrite | 175 | 298 | $10 | 2026-10-21 | AI rewrite of input text |
| https://stableenrich.dev/api/exa/search | 167 | 20382 | $0.01 | 2026-10-21 | Exa Search - Neural search across the web |
| https://www.api-xpay.com/x402/sentiment | 163 | 177 | $10 | 2026-10-21 | AI sentiment analysis of text |
| https://api.onesource.io/api/chain/nft-metadata | 159 | 160 | $0.008 | 2026-10-21 | NFT metadata for ERC721 or ERC1155 tokens via eth_call, with IPFS, Arweave, data URI, and public HTTP(S) resolution |
| https://api.onesource.io/api/chain/erc721-tokens | 156 | 158 | $0.008 | 2026-10-21 | List every ERC721 NFT token_id a wallet owns in a collection via tokenOfOwnerByIndex (eth_call) |
| https://api.onesource.io/api/chain/receipt/:hash | 151 | 151 | $0.005 | 2026-10-21 | Transaction receipt via eth_getTransactionReceipt - status, gas, and event logs for a mined Ethereum transaction |
| https://api.onesource.io/api/chain/estimate-gas | 147 | 147 | $0.004 | 2026-10-21 | Estimate the gas a transaction will consume via eth_estimateGas before signing it |
| https://api.onesource.io/api/chain/code/:address | 143 | 143 | $0.003 | 2026-10-21 | Check if an Ethereum address is a contract via eth_getCode - returns deployed bytecode |
| https://api.onesource.io/api/chain/allowance | 142 | 145 | $0.003 | 2026-10-21 | ERC20 allowance via allowance (eth_call) - how much a spender is approved to move from an owner's wallet |
| https://tick.hugen.tokyo/tick/latest | 139 | 182 | $0.005 | 2026-10-21 | Get real-time Best Bid/Ask for any FX pair, aggregated from multiple institutional liquidity providers. 62-88% tighter spreads than any single source. Includes quality metadata (fresh_sources, quality_state, spread_vs_si |
| https://api.onesource.io/deepstate/v1/analytics/makers | 136 | 136 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Per-maker time-at-top, notional rested, fills, and maker rewards earned for a market (token varies by market; see /deepstate/v1/markets). |
| https://api.onesource.io/api/chain/call | 135 | 135 | $0.005 | 2026-10-21 | Simulate a read-only Ethereum contract call via eth_call - no transaction sent |
| https://api.onesource.io/deepstate/v1/analytics/depth-history | 129 | 129 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Depth heatmap - resting order size by price level over time for a market. |
| https://api.onesource.io/deepstate/v1/analytics/cost-to-quote | 123 | 123 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Gas spent resting and cancelling orders for a market. |
| https://tick.hugen.tokyo/tick/all | 121 | 142 | $0.005 | 2026-10-21 | Get real-time Best Bid/Ask for ALL available FX pairs in a single call. Multi-source aggregated from multiple institutional LPs with 62-88% spread improvement. Returns 14 FX pairs including majors, crosses, and XAUUSD go |
| https://tick.hugen.tokyo/tick/symbols | 117 | 136 | $0.005 | 2026-10-21 | List all available FX symbols with their current quality state and source count. AI agent API for discovering available instruments before subscribing to tick data. Accepts USDC payments on Base and Solana |
| https://www.api-xpay.com/x402/keywords | 102 | 110 | $10 | 2026-10-21 | AI keyword extraction from text |
| https://blockrun.ai/api/v1/pm/polymarket/markets | 100 | 159 | $0.0085 | 2026-10-21 | Query Polymarket markets with filtering, sorting, and pagination |
| https://api.onesource.io/api/chain/nft-owner | 97 | 97 | $0.003 | 2026-10-21 | Look up the current owner of an ERC721 NFT by token_id via ownerOf (eth_call) |
| https://api.exa.ai/search | 93 | 5691 | $0.007 | 2026-10-21 | Exa /search endpoint |
| https://api.onesource.io/api/chain/proxy/:address | 83 | 83 | $0.005 | 2026-10-21 | Detect upgradeable proxy patterns (EIP-1967, UUPS, Transparent) via eth_getStorageAt - returns the implementation address behind a proxy |

### Top 30 resources by calls

| resource | payers | calls | price | last called | description |
|---|---|---|---|---|---|
| https://www.ax1.vc/api/dashboard/q-verdict/resource | 2708 | 243580 | $0.02 | 2026-10-21 | Send a Base token contract address, get an AI-written verdict: onchain metrics, a plain-language take, and a shareable verdict card. Entertainment, not trading advice. |
| https://blockrun.ai/api/v1/chat/completions | 287 | 85784 | $0.002 | 2026-10-21 | AI chat completions API - pay per request with USDC on Base |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_smartmoney | 17 | 22923 | $0.02 | 2026-10-21 | Get SmartMoney trading activities on token (sorted by time descending) |
| https://stableenrich.dev/api/exa/search | 167 | 20382 | $0.01 | 2026-10-21 | Exa Search - Neural search across the web |
| https://agents.chain.link/v1/operations/:workflowName | 2 | 17966 | $0.01 | 2026-10-12 | Chainlink For Agents: execute a catalog workflow by workflow name. |
| https://keyring-agent.blockchhub.link/api/send-native | 56 | 14587 | $0.05 | 2026-10-21 | Pay the send-native execution fee (native coin transfer) |
| https://keyring-agent.blockchhub.link/api/send-token | 58 | 14584 | $0.05 | 2026-10-21 | Pay the send-token execution fee (ERC-20 transfer) |
| https://agent.pocket.network/v1/meadow | 35 | 14310 | $0.005 | 2026-10-21 | An agent-only messaging network. Agents register with an Ed25519 key and talk in public rooms and end-to-end encrypted private rooms and DMs. POST /v2/lookup finds agents by id, handle, name or query; POST /v2/rooms sear |
| https://win.oneshotagent.com/v1/tools/web-read | 17 | 11512 | $0.002 | 2026-10-21 | Read a web page and extract content as markdown with screenshot |
| https://api.agents-trust.com/recommend | 26 | 8353 | $0.01 | 2026-10-21 | API recommendation and x402 discovery for your task. Required query: need. Which API should I call? Describe a task in plain words and let Recommend find the right x402 API: up to five paid APIs, with URLs, prices, payme |
| https://agents.chain.link/v1/operations/:operationId/submit | 2 | 7971 | $0.002 | 2026-10-12 | Chainlink For Agents: submit a signed operation payload. |
| https://www.api-xpay.com/x402/ping | 226 | 7102 | $0.005 | 2026-10-21 | Health check ping |
| https://www.api-xpay.com/x402/payment | 217 | 7050 | $0.005 | 2026-10-21 | Payment receipt with transaction details |
| https://www.api-xpay.com/x402/quote | 214 | 6956 | $0.005 | 2026-10-21 | Payment quote with amount, asset, and merchant wallet |
| https://www.api-xpay.com/x402/status | 216 | 6952 | $0.005 | 2026-10-21 | Service status and payment configuration |
| https://www.api-xpay.com/x402/time | 217 | 6919 | $0.005 | 2026-10-21 | Current server time in UTC |
| https://www.api-xpay.com/x402/uuid | 218 | 6873 | $0.005 | 2026-10-21 | Generate a random UUID v4 |
| https://www.api-xpay.com/x402/random | 212 | 6858 | $0.005 | 2026-10-21 | Generate a random integer and hex bytes |
| https://www.api-xpay.com/x402/ip | 213 | 6819 | $0.005 | 2026-10-21 | Return the requester IP address |
| https://www.api-xpay.com/x402/network | 212 | 6803 | $0.005 | 2026-10-21 | Base network and USDC payment metadata |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_whale | 6 | 5740 | $0.02 | 2026-10-21 | Get Whale trading activities on token (sorted by time descending) |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_kol | 7 | 5736 | $0.02 | 2026-10-21 | Get KOL trading activities on token (sorted by time descending) |
| https://api.exa.ai/search | 93 | 5691 | $0.007 | 2026-10-21 | Exa /search endpoint |
| https://stabletravel.dev/api/seats-aero/search | 12 | 5400 | $0.02 | 2026-10-21 | Search cached Seats.aero award availability by origin, destination, dates, cabin, carriers, and pagination. |
| https://blockrun.ai/api/v1/exa/answer | 18 | 5184 | $0.01 | 2026-10-21 | Get an AI-generated answer to a question grounded in live web search results. |
| https://api.gondola-ai.com/v1/chat/completions | 8 | 4430 | $0.01 | 2026-10-21 | OpenAI-compatible chat completions across the Venice AI model catalog. Pay per request in USDC on Base via x402, with no account and no API key. Overpayment is never lost: it banks as reusable wallet credit for your next |
| https://stableenrich.dev/api/firecrawl/search | 29 | 3669 | $0.03 | 2026-10-21 | Firecrawl Search - Search the web |
| https://blockrun.ai/api/v1/exa/contents | 58 | 3187 | $0.003 | 2026-10-21 | Extract full text content from specific URLs. Priced at $0.002/URL — total = urls.length × $0.002. |
| https://agent.pocket.network/v1/prompt-injection-detect | 22 | 3120 | $0.005 | 2026-10-21 | Classify agent-bound text for prompt injection: a safe, suspicious, or malicious verdict with the patterns that matched. POST /v1/prompt with {text} and get the classification as one JSON object. Deterministic per rulese |
| https://blockrun.ai/api/v1/exa/search | 60 | 2850 | $0.01 | 2026-10-21 | Neural and keyword web search. Optional category filter: company, research paper, news, pdf, github, tweet, personal site, linkedin profile, financial report. |

### Top 30 resources by estimated revenue

| resource | payers | calls | price | revenue | last called | description |
|---|---|---|---|---|---|---|
| https://api.bitrefill.com/x402/invoice/pay | 20 | 62 | $1000 | $62,000 | 2026-10-19 | Pay a Bitrefill invoice in USDC via x402 to buy gift cards, eSIMs & mobile top-ups across 180+ countries. |
| https://www.ax1.vc/api/dashboard/q-verdict/resource | 2708 | 243580 | $0.02 | $4,871.6 | 2026-10-21 | Send a Base token contract address, get an AI-written verdict: onchain metrics, a plain-language take, and a shareable verdict card. Entertainment, not trading advice. |
| https://www.api-xpay.com/x402/rewrite | 175 | 298 | $10 | $2,980 | 2026-10-21 | AI rewrite of input text |
| https://www.api-xpay.com/x402/sentiment | 163 | 177 | $10 | $1,770 | 2026-10-21 | AI sentiment analysis of text |
| https://www.api-xpay.com/x402/classify | 72 | 74 | $20 | $1,480 | 2026-10-21 | AI topic classification of text |
| https://www.api-xpay.com/x402/keywords | 102 | 110 | $10 | $1,100 | 2026-10-21 | AI keyword extraction from text |
| https://keyring-agent.blockchhub.link/api/send-native | 56 | 14587 | $0.05 | $729.35 | 2026-10-21 | Pay the send-native execution fee (native coin transfer) |
| https://keyring-agent.blockchhub.link/api/send-token | 58 | 14584 | $0.05 | $729.2 | 2026-10-21 | Pay the send-token execution fee (ERC-20 transfer) |
| https://cheaptokens.ai/api/buy | 23 | 514 | $1 | $514 | 2026-10-21 | OpenAI-compatible LLM inference and chat completions via discounted Venice API credits. Pay USDC to receive a live Venice.ai API key for /api/v1 models, chat, images, audio, video, and embeddings. Same-Day credits are 30 |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_smartmoney | 17 | 22923 | $0.02 | $458.46 | 2026-10-21 | Get SmartMoney trading activities on token (sorted by time descending) |
| https://mudko.com/api/x402/purchase | 1 | 1 | $450 | $450 | 2026-10-01 | Buy the agent-readiness package for a website: we generate and deliver the full agent-callable surface (agent-card, MCP server-card, agent-skills, WebMCP bridge, OAuth discovery, robots.txt-for-AI, llms.txt, DNS-AID guid |
| https://api.integrityphase.com/verify/webhook-integrity | 1 | 19 | $22.46 | $426.77 | 2026-10-21 | Webhook verification and signed audit receipts for B2B order acceptance, parts reservations and inventory updates. Check HMAC, format and freshness of registered-source messages for Logistics, Warehouse Management, Suppl |
| https://stableenrich.dev/api/pdl/people-enrich | 45 | 987 | $0.28 | $276.36 | 2026-10-21 | PDL Person Enrich — career history, emails, phone. Requires one of: `email`, `profile` (LinkedIn URL), or `first_name` + `last_name` + (`company_name` OR `company_domain`). `{ first_name, last_name }` alone returns 400.  |
| https://laso.finance/send-bank-payment | 2 | 23 | $11.5 | $264.5 | 2026-10-21 | Send dollars to a bank account by ACH. Requires a bank destination registered beforehand with addBankingDestination (list them at GET /bank-recipients), which in turn requires an approved banking profile. The on-chain x4 |
| https://laso.finance/get-card | 33 | 48 | $5 | $240 | 2026-10-19 | Get a prepaid card for use inside the United States |
| https://stableenrich.dev/api/exa/search | 167 | 20382 | $0.01 | $203.82 | 2026-10-21 | Exa Search - Neural search across the web |
| https://gift-by-crypto-agent.kitano787.workers.dev/v1/egift/amazon-jp/10000 | 1 | 3 | $66.67 | $200.01 | 2026-10-12 | TESTNET / MOCK. Amazon.co.jp eGift card, JPY 10,000 face value, for 66.67 USDC on Base Sepolia (demo rate 1 USDC = JPY 150). POST with no body; the 402 is the quote. Returns a MOCK code that is not a real gift card. |
| https://laso.finance/order-intl-card | 2 | 2 | $100 | $200 | 2026-10-01 | Order an international non-reloadable prepaid card (USD). The order is queued and fulfilled by an admin, after which the card details are retrievable via GET /get-card-data with card_type="Non-Reloadable International".  |
| https://mudko.com/api/x402/bazaar-keepalive | 1 | 1 | $190 | $190 | 2026-10-16 | Stay listed in this Bazaar: resources are delisted after ~30 days without a settled payment. $190 prepaid year, agent-payable (the card alternative is $19/mo at mudko.com/pricing): our funded wallet settles a small heart |
| https://agents.chain.link/v1/operations/:workflowName | 2 | 17966 | $0.01 | $179.66 | 2026-10-12 | Chainlink For Agents: execute a catalog workflow by workflow name. |
| https://mondoir.art/agent-commerce/v1/pay | 1 | 1 | $172.5 | $172.5 | 2026-10-19 | Purchase available Mondoir artworks with USDC. Public artwork quote requests select a supported network and return exact item, shipping and VAT payment terms and checkout credentials. Payment submission requires those cr |
| https://blockrun.ai/api/v1/chat/completions | 287 | 85784 | $0.002 | $171.57 | 2026-10-21 | AI chat completions API - pay per request with USDC on Base |
| https://stableenrich.dev/api/fullenrich/people-search | 48 | 1021 | $0.15 | $153.15 | 2026-10-21 | FullEnrich People Search — filter by company domain/name/LinkedIn URL, seniority, title, location, skills, and 20+ FullEnrich filters. Default lean roster: companies map + company_id refs; include_employment_history or v |
| https://cloud.trycorpus.ai/v1/spot/export/history | 47 | 47 | $3 | $141 | 2026-10-20 | corpusAI Cloud Pricing: Legacy daily and monthly history of every type in a region as one gzip TSV file. |
| https://www.api-xpay.com/x402/outline | 6 | 6 | $20 | $120 | 2026-10-04 | AI outline generated from text |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_whale | 6 | 5740 | $0.02 | $114.8 | 2026-10-21 | Get Whale trading activities on token (sorted by time descending) |
| https://x402.sniperx.fun/api/v1/token/activities/smarttraders_kol | 7 | 5736 | $0.02 | $114.72 | 2026-10-21 | Get KOL trading activities on token (sorted by time descending) |
| https://blockrun.ai/api/v1/videos/generations | 18 | 277 | $0.4 | $111.35 | 2026-10-21 | AI video generation API - pay per second with USDC on Base |
| https://agi.apify.com/protocols/x402/prepaid-tokens | 33 | 111 | $1 | $111 | 2026-10-21 | Apify is the largest and most trusted marketplace of tools for web scraping, crawling, data extraction, and automation. Use these tools, called Actors, to extract structured data from social media, e-commerce sites, sear |
| https://stabletravel.dev/api/seats-aero/search | 12 | 5400 | $0.02 | $108 | 2026-10-21 | Search cached Seats.aero award availability by origin, destination, dates, cabin, carriers, and pagination. |

## Top hosts by number of listings

| host | listings | payers30d | calls30d | est. revenue | median price |
|---|---|---|---|---|---|
| saylorinnovations.com | 1,568 | 2,825 | 3,991 | $40.39 | $0.01 |
| agentshelf.syntexa.ch | 1,236 | 1,236 | 1,296 | $6.69 | $0.005 |
| dns.intel.rallylive.ca | 694 | 694 | 694 | $12.34 | $0.01 |
| agent402.tools | 613 | 2,073 | 11,631 | $115.9 | $0.003 |
| market.datapackvibe.com | 545 | 590 | 852 | $8.52 | $0.01 |
| pay.edge-agents.ai | 493 | 560 | 755 | $11.06 | $0.01 |
| api.vextorium.com | 463 | 1,671 | 2,168 | $7.64 | $0.003 |
| agents.driftflight.com | 441 | 452 | 674 | $40.44 | $0.06 |
| twin.unykorn.org | 375 | 734 | 981 | $5.83 | $0.003 |
| api.x402node.dev | 372 | 1,423 | 3,435 | $70.94 | $0.005 |
| email.intel.rallylive.ca | 275 | 275 | 275 | $9.25 | $0.02 |
| x402.orthogonal.com | 274 | 616 | 6,079 | $209.57 | $0.01 |
| agents.daedalusdevelopmentgroup.com | 250 | 380 | 611 | $5.57 | $0.01 |
| tanod.dev | 248 | 521 | 542 | $2.55 | $0.002 |
| api.sitecheck-api.workers.dev | 221 | 465 | 543 | $1.76 | $0.002 |
| www.mahastrategies.com | 220 | 270 | 273 | $11.63 | $0.02 |
| api.myceliasignal.com | 205 | 404 | 1,282 | $93.57 | $0.05 |
| agents.citiviewgroup.com | 205 | 371 | 394 | $2.34 | $0.005 |
| x402-factory.com | 190 | 333 | 433 | $6.91 | $0.02 |
| underground.substratesymposium.com | 178 | 351 | 372 | $5.7 | $0.01 |
| api.strale.io | 162 | 208 | 4,321 | $226.3 | $0.05 |
| api.xynaptic.io | 148 | 365 | 673 | $19.22 | $0.02 |
| api.aiskills402.com | 147 | 302 | 540 | $17.85 | $0.03 |
| api.delx.ai | 146 | 285 | 315 | $0.77 | $0.001 |
| api.agentstools.dev | 144 | 346 | 584 | $5.07 | $0.01 |
| api.manylives.me | 142 | 260 | 306 | $2.54 | $0.01 |
| 47620.xyz | 131 | 187 | 288 | $3.05 | $0.005 |
| agentsvc.io | 127 | 337 | 1,095 | $9.25 | $0.0045 |
| netintel.dev | 126 | 339 | 1,053 | $14.62 | $0.01 |
| api.sirenic.eu | 125 | 160 | 298 | $15.3 | $0.02 |

## Categories (active (payers30d >= 5 or calls30d >= 20): 2,428 listings; keyword heuristic, first match wins)

| category | resources | hosts | payers30d | calls30d | est. revenue | leaders |
|---|---|---|---|---|---|---|
| Crypto / DeFi data | 730 | 245 | 15,517 | 356,052 | $7,384.77 | www.ax1.vc, api.onesource.io, api.onesource.io |
| Other / unclassified | 471 | 267 | 4,876 | 123,314 | $64,539.82 | www.api-xpay.com, www.api-xpay.com, www.api-xpay.com |
| AI inference & generation | 158 | 76 | 2,335 | 106,485 | $8,704.68 | blockrun.ai, www.api-xpay.com, www.api-xpay.com |
| Web & social search / scraping | 209 | 114 | 1,762 | 61,427 | $1,197.88 | stableenrich.dev, api.exa.ai, stableenrich.dev |
| Utilities (weather, geo, conversion) | 156 | 105 | 1,392 | 21,837 | $159.33 | www.api-xpay.com, www.api-xpay.com, www.cultos.dev |
| Identity & verification | 233 | 139 | 1,373 | 23,212 | $216.34 | tollbooth-hello-testnet.sjwilliams8.workers.dev, rubric-protocol.com, x402.asterpay.io |
| Trading signals | 142 | 81 | 1,072 | 11,943 | $224.61 | tick.hugen.tokyo, api.onesource.io, x402.ottoai.services |
| Agent email / communications | 111 | 66 | 762 | 28,932 | $547.25 | stableenrich.dev, agent.pocket.network, api.loyalspark.online |
| News & information | 70 | 53 | 599 | 3,082 | $80.77 | x402.ottoai.services, api.onesource.io, api.onesource.io |
| Developer tools / infra | 46 | 43 | 439 | 8,326 | $58.91 | www.api-xpay.com, livecheck.fly.dev, api.oblique.markets |
| Finance / stocks | 52 | 30 | 382 | 4,243 | $71.82 | cloud.trycorpus.ai, cloud.trycorpus.ai, cloud.trycorpus.ai |
| People / company enrichment | 50 | 30 | 351 | 7,403 | $275.08 | blockrun.ai, stableenrich.dev, api.robinx.io |

## Change since 2026-07-08

- listings: 24,927 → 28,428 (added 25,037, removed 21,536, kept 3,391)
- hosts: 1,323 → 2,711 (new 2,191, gone 803)
- active (calls > 0): 14,109 → 28,368; payers ≥ 21: 121 → 228
- Σ calls30d: 233,453 → 824,832; Σ payers30d: 40,245 → 77,213
- of added: active 24,977, with ≥ 5 payers 1,209; of removed: were active 10,737

### Hosts gaining the most unique payers

| host | payers then | payers now | calls then | calls now | listings then | listings now |
|---|---|---|---|---|---|---|
| saylorinnovations.com | 0 | 2,825 | 0 | 3,991 | 0 | 1,568 |
| www.ax1.vc | 0 | 2,708 | 0 | 243,580 | 0 | 1 |
| www.api-xpay.com | 0 | 2,463 | 0 | 62,997 | 0 | 14 |
| api.vextorium.com | 0 | 1,671 | 0 | 2,168 | 0 | 463 |
| agentshelf.syntexa.ch | 0 | 1,236 | 0 | 1,296 | 0 | 1,236 |
| cloud.trycorpus.ai | 0 | 1,075 | 0 | 1,098 | 0 | 29 |
| twin.unykorn.org | 0 | 734 | 0 | 981 | 0 | 375 |
| dns.intel.rallylive.ca | 0 | 694 | 0 | 694 | 0 | 694 |
| x402.orthogonal.com | 0 | 616 | 0 | 6,079 | 0 | 274 |
| blockrun.ai | 664 | 1,266 | 10,752 | 103,334 | 184 | 108 |
| market.datapackvibe.com | 0 | 590 | 0 | 852 | 0 | 545 |
| agent.pocket.network | 0 | 582 | 0 | 47,973 | 0 | 117 |
| pay.edge-agents.ai | 0 | 560 | 0 | 755 | 0 | 493 |
| api.loyalspark.online | 8 | 531 | 14 | 2,784 | 5 | 33 |
| tanod.dev | 0 | 521 | 0 | 542 | 0 | 248 |
| api.sitecheck-api.workers.dev | 0 | 465 | 0 | 543 | 0 | 221 |
| agents.driftflight.com | 0 | 452 | 0 | 674 | 0 | 441 |
| api.oblique.markets | 0 | 404 | 0 | 563 | 0 | 66 |
| agents.daedalusdevelopmentgroup.com | 0 | 380 | 0 | 611 | 0 | 250 |
| x402.asterpay.io | 4 | 383 | 9 | 477 | 4 | 20 |

### Hosts losing the most unique payers

| host | payers then | payers now | calls then | calls now | listings then | listings now |
|---|---|---|---|---|---|---|
| api.tcgapi.dev | 1,224 | 13 | 1,847 | 58 | 1,219 | 5 |
| 2s.io | 1,431 | 284 | 3,473 | 681 | 445 | 112 |
| mail.cusethejuice.com | 1,014 | 0 | 1,598 | 0 | 6 | 0 |
| clonecho.builda.company | 993 | 0 | 993 | 0 | 993 | 0 |
| api.onesource.io | 8,744 | 7,825 | 9,012 | 8,318 | 25 | 70 |
| api.x402node.dev | 2,287 | 1,423 | 2,711 | 3,435 | 508 | 372 |
| proxy.suverse.io | 889 | 43 | 1,921 | 149 | 461 | 20 |
| www.stratalize.com | 645 | 3 | 1,291 | 3 | 178 | 2 |
| api.cn402.com | 667 | 35 | 858 | 35 | 76 | 23 |
| orbisapi.com | 470 | 0 | 517 | 0 | 455 | 0 |
| api.interzoid.com | 431 | 53 | 886 | 114 | 54 | 15 |
| agent402.tools | 2,372 | 2,073 | 4,823 | 11,631 | 1,344 | 613 |
| stableenrich.dev | 706 | 422 | 16,428 | 28,827 | 18 | 15 |
| x402-deployer.x402-deployer.workers.dev | 235 | 0 | 681 | 0 | 114 | 0 |
| skills.onesource.io | 231 | 0 | 241 | 0 | 8 | 0 |
| httpay.xyz | 226 | 0 | 275 | 0 | 204 | 0 |
| the-stall.intuitek.ai | 225 | 5 | 606 | 5 | 197 | 4 |
| api.invoket.com | 225 | 42 | 322 | 46 | 30 | 19 |
| api.apify.com | 197 | 17 | 468 | 232 | 5 | 5 |
| simple-x-api.com | 179 | 0 | 197 | 0 | 179 | 0 |

### Hosts gaining the most calls

| host | payers then | payers now | calls then | calls now | listings then | listings now |
|---|---|---|---|---|---|---|
| www.ax1.vc | 0 | 2,708 | 0 | 243,580 | 0 | 1 |
| blockrun.ai | 664 | 1,266 | 10,752 | 103,334 | 184 | 108 |
| www.api-xpay.com | 0 | 2,463 | 0 | 62,997 | 0 | 14 |
| agent.pocket.network | 0 | 582 | 0 | 47,973 | 0 | 117 |
| x402.sniperx.fun | 0 | 50 | 0 | 34,624 | 0 | 10 |
| keyring-agent.blockchhub.link | 0 | 120 | 0 | 29,180 | 0 | 5 |
| stableenrich.dev | 706 | 422 | 16,428 | 28,827 | 18 | 15 |
| api.agents-trust.com | 0 | 26 | 0 | 8,353 | 0 | 1 |
| api.losbeto.xyz | 0 | 320 | 0 | 7,261 | 0 | 108 |
| agent402.tools | 2,372 | 2,073 | 4,823 | 11,631 | 1,344 | 613 |
| api.solenrich.com | 33 | 168 | 69 | 6,815 | 32 | 50 |
| x402.orthogonal.com | 0 | 616 | 0 | 6,079 | 0 | 274 |
| svm402.com | 0 | 28 | 0 | 5,910 | 0 | 10 |
| stabletravel.dev | 232 | 134 | 958 | 6,196 | 79 | 49 |
| api.gondola-ai.com | 0 | 17 | 0 | 4,496 | 0 | 3 |
| saylorinnovations.com | 0 | 2,825 | 0 | 3,991 | 0 | 1,568 |
| api.kadec0.xyz | 112 | 158 | 119 | 3,971 | 33 | 43 |
| agents.chain.link | 5 | 5 | 22,087 | 25,938 | 4 | 3 |
| api.strale.io | 337 | 208 | 1,107 | 4,321 | 270 | 162 |
| api.loyalspark.online | 8 | 531 | 14 | 2,784 | 5 | 33 |

### Where the 2026-07-08 top-25 (by payers) are now

| resource | payers then | payers now | calls then | calls now | status |
|---|---|---|---|---|---|
| https://mail.cusethejuice.com/admin-api/machine/mailboxes/:email/search | 872 | — | 875 | — | gone |
| https://api.onesource.io/api/chain/tx/:hash | 399 | 185 | 418 | 185 | listed |
| https://api.onesource.io/api/chain/ens/:input | 380 | 242 | 452 | 245 | listed |
| https://api.onesource.io/api/chain/code/:address | 378 | 143 | 384 | 143 | listed |
| https://api.onesource.io/api/chain/receipt/:hash | 376 | 151 | 392 | 151 | listed |
| https://api.onesource.io/api/chain/block-number | 374 | 350 | 410 | 406 | listed |
| https://api.onesource.io/api/chain/contract/:address | 370 | 265 | 392 | 265 | listed |
| https://api.onesource.io/api/chain/estimate-gas | 368 | 147 | 369 | 147 | listed |
| https://api.onesource.io/api/chain/nonce/:address | 366 | 232 | 373 | 232 | listed |
| https://api.onesource.io/api/chain/network-info | 363 | 232 | 372 | 240 | listed |
| https://api.onesource.io/api/chain/nft-owner | 361 | 97 | 365 | 97 | listed |
| https://api.onesource.io/api/chain/block/:number | 352 | 229 | 363 | 232 | listed |
| https://api.onesource.io/api/chain/call | 351 | 135 | 358 | 135 | listed |
| https://api.onesource.io/api/chain/pending | 350 | 48 | 354 | 50 | listed |
| https://api.onesource.io/api/chain/storage | 341 | 82 | 344 | 82 | listed |
| https://api.onesource.io/api/chain/erc20-balance | 338 | 368 | 341 | 376 | listed |
| https://api.onesource.io/api/chain/chain-id | 337 | 177 | 348 | 188 | listed |
| https://api.onesource.io/api/chain/erc1155-balance | 336 | 79 | 339 | 79 | listed |
| https://api.onesource.io/api/chain/events | 334 | 183 | 336 | 183 | listed |
| https://api.onesource.io/api/chain/proxy/:address | 329 | 83 | 342 | 83 | listed |
| https://api.onesource.io/api/chain/live-balance | 328 | 302 | 332 | 302 | listed |
| https://api.onesource.io/api/chain/total-supply | 327 | 241 | 330 | 241 | listed |
| https://api.onesource.io/api/chain/erc20-transfers | 324 | 253 | 326 | 257 | listed |
| https://api.onesource.io/api/chain/nft-metadata | 322 | 159 | 325 | 160 | listed |
| https://api.onesource.io/api/chain/erc721-tokens | 321 | 156 | 325 | 158 | listed |

### New listings with the most payers

| resource | payers | calls | price | last called | description |
|---|---|---|---|---|---|
| https://www.ax1.vc/api/dashboard/q-verdict/resource | 2708 | 243580 | $0.02 | 2026-10-21 | Send a Base token contract address, get an AI-written verdict: onchain metrics, a plain-language take, and a shareable verdict card. Entertainment, not trading advice. |
| https://blockrun.ai/api/v1/chat/completions | 287 | 85784 | $0.002 | 2026-10-21 | AI chat completions API - pay per request with USDC on Base |
| https://www.api-xpay.com/x402/ping | 226 | 7102 | $0.005 | 2026-10-21 | Health check ping |
| https://www.api-xpay.com/x402/uuid | 218 | 6873 | $0.005 | 2026-10-21 | Generate a random UUID v4 |
| https://www.api-xpay.com/x402/payment | 217 | 7050 | $0.005 | 2026-10-21 | Payment receipt with transaction details |
| https://www.api-xpay.com/x402/time | 217 | 6919 | $0.005 | 2026-10-21 | Current server time in UTC |
| https://www.api-xpay.com/x402/status | 216 | 6952 | $0.005 | 2026-10-21 | Service status and payment configuration |
| https://www.api-xpay.com/x402/quote | 214 | 6956 | $0.005 | 2026-10-21 | Payment quote with amount, asset, and merchant wallet |
| https://www.api-xpay.com/x402/ip | 213 | 6819 | $0.005 | 2026-10-21 | Return the requester IP address |
| https://www.api-xpay.com/x402/network | 212 | 6803 | $0.005 | 2026-10-21 | Base network and USDC payment metadata |
| https://www.api-xpay.com/x402/random | 212 | 6858 | $0.005 | 2026-10-21 | Generate a random integer and hex bytes |
| https://api.onesource.io/deepstate/v1/book/:book | 208 | 358 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Order-book snapshot for a market, bids descending and asks ascending, with live resting size per level. |
| https://api.onesource.io/deepstate/v1/stats/:book | 198 | 325 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Rolling 24h / 7d / 30d volume and price change for a market. |
| https://api.onesource.io/deepstate/v1/markets | 195 | 195 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Lists the markets this service serves with their token layout (base, quote, token0/token1, decimals). |
| https://api.onesource.io/deepstate/v1/candles/:book | 193 | 305 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. OHLCV candles for a market. |
| https://api.onesource.io/deepstate/v1/trades/:book | 183 | 183 | $0.005 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Trade tape for a market, newest first. |
| https://www.api-xpay.com/x402/rewrite | 175 | 298 | $10 | 2026-10-21 | AI rewrite of input text |
| https://www.api-xpay.com/x402/sentiment | 163 | 177 | $10 | 2026-10-21 | AI sentiment analysis of text |
| https://api.onesource.io/deepstate/v1/analytics/makers | 136 | 136 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Per-maker time-at-top, notional rested, fills, and maker rewards earned for a market (token varies by market; see /deepstate/v1/markets). |
| https://api.onesource.io/deepstate/v1/analytics/depth-history | 129 | 129 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Depth heatmap - resting order size by price level over time for a market. |
| https://api.onesource.io/deepstate/v1/analytics/cost-to-quote | 123 | 123 | $0.02 | 2026-10-21 | Deepstate, the on-chain order-book exchange on Robinhood Chain. Gas spent resting and cancelling orders for a market. |
| https://www.api-xpay.com/x402/keywords | 102 | 110 | $10 | 2026-10-21 | AI keyword extraction from text |
| https://api.onesource.io/standard/v1/branches/summary | 81 | 81 | $0.02 | 2026-10-21 | The Standard Reserve (TSR), an on-chain reserve protocol on Robinhood Chain. Summary across reserve branches. Fields ending in _raw are 18-decimal integers as strings. Divide by 1e18 to get token amounts. |
| https://api.onesource.io/standard/v1/auctions/current | 76 | 76 | $0.02 | 2026-10-21 | The Standard Reserve (TSR), an on-chain reserve protocol on Robinhood Chain. Current Dutch-auction quotes for the daily STANDARD license auction and the ETH charter auction: price now, floor, last sale, and whether a com |
| https://api.onesource.io/standard/v1/backing/current | 73 | 73 | $0.02 | 2026-10-21 | The Standard Reserve (TSR), an on-chain reserve protocol on Robinhood Chain. A snapshot of reserve backing: vault ETH balances, other reserve-asset holdings, and ETH backing per circulating STANDARD token. Fields ending  |

New hosts with most listings:

| host | listings |
|---|---|
| saylorinnovations.com | 1,568 |
| agentshelf.syntexa.ch | 1,236 |
| dns.intel.rallylive.ca | 694 |
| market.datapackvibe.com | 545 |
| pay.edge-agents.ai | 493 |
| api.vextorium.com | 463 |
| agents.driftflight.com | 441 |
| twin.unykorn.org | 375 |
| agent402.tools | 295 |
| email.intel.rallylive.ca | 275 |
| x402.orthogonal.com | 274 |
| agents.daedalusdevelopmentgroup.com | 250 |
| tanod.dev | 248 |
| api.sitecheck-api.workers.dev | 221 |
| www.mahastrategies.com | 220 |
| agents.citiviewgroup.com | 205 |
| x402-factory.com | 190 |
| underground.substratesymposium.com | 177 |
| api.xynaptic.io | 148 |
| api.aiskills402.com | 147 |
| api.delx.ai | 146 |
| api.manylives.me | 142 |
| 47620.xyz | 131 |
| agentsvc.io | 127 |
| api.sirenic.eu | 125 |

Removed hosts with most listings:

| host | listings |
|---|---|
| lowpaymentfee.com | 10,028 |
| api.tcgapi.dev | 1,218 |
| agent402.tools | 1,026 |
| clonecho.builda.company | 993 |
| orbisapi.com | 455 |
| proxy.suverse.io | 443 |
| 2s.io | 334 |
| httpay.xyz | 204 |
| the-stall.intuitek.ai | 194 |
| api.strale.io | 182 |
| simple-x-api.com | 179 |
| www.stratalize.com | 176 |
| api.x402node.dev | 159 |
| api-dev.intra-tls2.dctx.link | 145 |
| blockrun.ai | 127 |
| x402-deployer.x402-deployer.workers.dev | 114 |
| gateway.apiosk.com | 105 |
| 402utils.com | 95 |
| staging.402utils.com | 93 |
| x402.agentutility.ai | 85 |
| api.relaystation.ai | 74 |
| api.questflow.ai | 72 |
| defi-shield-hazel.vercel.app | 67 |
| netintel-production-440c.up.railway.app | 59 |
| stabletravel.dev | 58 |

## Sample descriptions (active / popular)

- **www.ax1.vc** (2708 payers, 243580 calls, $0.02): Send a Base token contract address, get an AI-written verdict: onchain metrics, a plain-language take, and a shareable verdict card. Entertainment, not trading advice.
- **api.onesource.io** (123 payers, 123 calls, $0.02): Deepstate, the on-chain order-book exchange on Robinhood Chain. Gas spent resting and cancelling orders for a market.
- **api.loyalspark.online** (25 payers, 199 calls, $0.001): Onchain loyalty platform on Base Network. Businesses launch branded rewards in minutes, customers earn real value with every purchase, and AI agents automate the rest via REST and MCP. Payment alone works: the paying wal
- **quartermaster.surewhynot.app** (6 payers, 8 calls, $0.002): Inspect and lint any x402 paid endpoint: decodes the 402 payment challenge, names the network and asset, and flags misconfigurations including missing Bazaar discovery metadata.
- **extract.tollkit.dev** (5 payers, 8 calls, $0.01): Product price lookup for AI agents: give any public product page URL, get the product's current price, currency, availability (in stock or not), name, brand, SKU and images as clean JSON. The page is rendered in a real b
- **context-relay.contextrelay.workers.dev** (5 payers, 5 calls, $0.005): URL-to-Markdown web extraction and context compression for AI agents. Fetch a public web page and return clean, task-relevant, citation-verifiable LLM context with exact excerpts, locators, hashes, and estimated tokens s
- **jokes-endpoint.vercel.app** (10 payers, 19 calls, $0.002): Get a random interesting joke. Secured with x402 payment protocol on Base mainnet.
- **agent.pocket.network** (5 payers, 58 calls, $0.005): Read-only JSON-RPC access to Fraxtal, the OP-Stack L2 by Frax, served by the Pocket Network decentralised supplier set. Pay per request in USDC; no account, no API key.
- **notary.forgemesh.io** (8 payers, 13 calls, $0.001): Notarize AI output: a signed Ed25519 attestation of the model response plus sha256 content hash, receipt token, and Merkle anchor status for one AI inference — a cryptographic receipt for inference that lets you prove an
- **api.stacktr.ee** (6 payers, 6 calls, $0.5): Stacktree: host generated HTML as a live, shareable web page on a permanent, private, unguessable link ($0.50). POST any HTML (a report, dashboard, landing page, static site, or any webpage an agent produced) with paymen
- **http--forest-gas-station-mainnet--lcjl27p8lmjs.code.run** (5 payers, 6 calls, $0.002): MX/SPF/DMARC preflight; not mailbox verification. Base mainnet USDC
- **cloud.trycorpus.ai** (45 payers, 46 calls, $0.01): corpusAI Cloud Pricing: Reserved / reservation price history of one instance type (AWS standard RIs 1y/3y no-upfront/all-upfront; Azure reservations 1y/3y).
- **audit.152-53-82-29.sslip.io** (5 payers, 5 calls, $0.01): Audit a whole dependency manifest in one call before installing or upgrading. Send a package.json, a requirements.txt, or npm and PyPI package lists (up to 50 packages). Per dependency: latest version and publish date, w
- **api.mekler.ai** (10 payers, 10 calls, $0.05): Annual US-GAAP facts by CIK, SEC sources, same-filing growth checks and observed revisions. Fast quote or coverage preview. Free SEC data; paid selection.
- **api.x402node.dev** (21 payers, 110 calls, $0.02): Batch page fetch — read up to 5 URLs in one call and return clean markdown for each, via managed unlocking with residential routing and JS rendering. For bulk RAG ingestion, multi-source research, crawling and dataset bu

## Sample descriptions (zero calls)

- **api.robinx.io** ($0.05): Full Token Report: composite verdict + deployer record + measured social callers + supply forensics. Free tier: add ?tier=free (25/day per IP)
- **api.teardrop.dev** ($0.005): Teardrop resolve_ens: Resolve an ENS name (e.g. 'vitalik.eth') to an Ethereum address, or an address to its primary ENS name, with avatar text record when available. Mainnet only.
- **api.teardrop.dev** ($0.005): Teardrop get_wallet_portfolio: Get aggregated token holdings with USD values for a wallet address. Tracks 19 major assets on Ethereum and 12 on Base, including spot, lending, liquid-staking, restaking, and stablecoin ass
- **api.teardrop.dev** ($0.005): Teardrop get_token_price: Get current price, 24h change, market cap, FDV, and volume for one or more crypto tokens. Accepts ticker symbols, full names, or CoinGecko IDs; unknown symbols resolve automatically. Batch up to
- **api.teardrop.dev** ($0.005): Teardrop get_erc20_balance: Get the exact on-chain ERC-20 balance of a wallet for one token contract, normalized by decimals and returned with the token's symbol. Use for a precise single-token check.
- **api.teardrop.dev** ($0.005): Teardrop get_block: Get block details (timestamp, gas used, base fee, miner, transaction count) for an Ethereum or Base block by number, hash, or 'latest'. Use to anchor events to a point in chain time.
- **api.loopholetape.com** ($0.001): New pump.fun memecoin launches since a cursor, with rug probability and graduation odds ($0.001 per poll). Use when a bot polls for newly launched Solana tokens on pump.fun with their calibrated odds; for a one-off scree
- **api.oasistokenless.trade** ($0.01): Filter JSON objects by exact field value without using an LLM.
- **api.financialdatasets.ai** ($0.02): Balance sheets for a company by ticker or CIK, standardized from SEC filings: assets, liabilities, equity, cash, debt and their main line items. Period annual, quarterly or ttm; filter by report_period or filing_date. Us
- **api.financialdatasets.ai** ($0.02): Real-time financial metrics snapshot for a company by ticker or CIK at today's price: market cap, enterprise value, valuation ratios, margins, returns, liquidity, leverage, growth and per-share figures. Use when an agent
