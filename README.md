# Release Desk Monitoring

Separate 24x7 monitoring dashboard for Guru/Kabir: health, Railway deployments, API performance/errors, Neon DB/tenants/documents, GitHub PR/CI/Actions, Clerk users, costs/forecasts/renewals, alerts, manual expenses.

Stack: Next.js + TypeScript + Tailwind, Clerk auth, Neon Postgres via `@neondatabase/serverless`, Recharts. Dark slate + amber UI matching generated screens closely (not literal pixel copy).

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
No env = demo mode, open locally, data labelled demo/manual/estimated. Unknown is never shown as zero.

## Deploy free, separate from Railway
Kabir deploys himself. Recommended: Vercel Hobby free for Next.js dashboard, separate from Railway so dashboard stays up if Railway is down.
1. Create GitHub repo `release-desk-monitoring` under Kabir191, push this folder.
2. Import repo in Vercel, framework Next.js, add env vars from `.env.example`.
3. Create separate Clerk application for monitoring, add Kabir/Guru users, set publishable/secret keys.
4. Create separate Neon project/database for monitoring, set `DATABASE_URL`, run `db/schema.sql` in Neon SQL editor.
5. Add provider tokens server-side only. Never commit secrets.
6. Optional free uptime: Better Stack/UptimeRobot ping `/api/health`. Vercel Cron free can call `/api/cron` daily with `Authorization: Bearer $CRON_SECRET`; more frequent collector needs external free cron/uptime or paid plan.

## Tokens needed
- Railway: `RAILWAY_API_TOKEN`, `RAILWAY_PROJECT_ID`, optional environment id. Validate billing fields on actual account; monetary billing may stay manual.
- Neon: `NEON_API_KEY`, `NEON_PROJECT_ID`. Validate consumption/storage fields and key scope.
- Clerk: separate monitoring Clerk keys + `CLERK_API_KEY` for user count. Exact billable MRU may be manual.
- GitHub: fine-grained read-only `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`.
- Manual only: ChatGPT, Claude subscription, Muse, Jira/Confluence billing/allowance/renewals. OpenAI/Anthropic API usage is separate from subscriptions; do not double-count. Never scrape consumer accounts or store session cookies.
- WhatsApp alerts are not genuinely free for proactive automation; dashboard + email/uptime first.

## APIs
- `GET /api/health` target health check
- `GET /api/providers` server-side provider snapshot
- `GET|POST /api/collect` collector snapshot, saves collector_state to Neon if configured
- `GET /api/cron` protected by CRON_SECRET
- `GET|POST /api/expenses` manual expenses
- `POST /api/alerts/ack` acknowledge alert

## Safety
Tokens server-side only, aggregate metrics only, no tenant documents/PII/connection strings to browser. Monitoring checks must not keep Neon compute awake; use liveness without DB and bounded polling. Alert thresholds 70/85/95%, acknowledge is not resolved.
