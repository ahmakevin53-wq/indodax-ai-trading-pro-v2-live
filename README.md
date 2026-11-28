# INDODAX AI TRADING PRO V2 — LIVE API STARTER

This package adds real Indodax Trade API V2 account reading and a guarded LIMIT-order endpoint. It is NOT a completed unattended auto-trading bot. There is no persistent daily-loss ledger, position manager, scheduled strategy, duplicate-order recovery, or production kill switch. Do not use unattended.

## Netlify deploy settings
Publish directory: `.`
Functions directory: `netlify/functions`

Set environment variables in Netlify (not in frontend/Git):
- INDODAX_API_KEY
- INDODAX_API_SECRET
- BOT_ACCESS_PASSWORD (long unique password)
- LIVE_TRADING_ENABLED=false
- MAX_ORDER_IDR=50000

Deploy again after setting variables. Initially keep LIVE_TRADING_ENABLED=false. Verify account endpoint and canTrade. Only after independent code review and risk review should the owner consider unlocking order submission. The order function allowlists BTCIDR, ETHIDR, SOLIDR, XRPIDR, DOGEIDR; allows LIMIT only; requires a separate bot password; and caps order notional to MAX_ORDER_IDR (default Rp50,000). The code has no withdrawal endpoint.

Use Indodax Trade API V2 permissions Reading + Spot Trading only. Do not enable IDR & Crypto Withdrawal. A real automated 24/7 bot still requires persistent storage, daily loss tracking, duplicate-order protection, position reconciliation, monitoring/alerts, heartbeat/deadman handling, and a tested emergency stop.
