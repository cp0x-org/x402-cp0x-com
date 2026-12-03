window._env_ = {
  // Public base URL of the x402-api backend (its x402 server) — the only API
  // setting. The interface reads /openapi.json and /api/v1/free/... from it, and
  // every endpoint URL on the Services page is built from it, so it must be the
  // absolute address people and agents call: https://x402-api.cp0x.com in
  // production, http://localhost:8081 for a local `make run`.
  // Empty or missing → https://x402-api.cp0x.com.
  X402_API_URL: 'https://x402-api.cp0x.com',
};
