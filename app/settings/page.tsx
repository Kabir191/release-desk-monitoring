
import {Shell,KpiCard,Section} from '@/components/ui'; import {kpis,alerts,expenses,tenants,prs} from '@/lib/demo'; import {LatencyChart,CostChart,GrowthChart} from '@/components/charts'; import {ExpenseForm,AckButton} from '@/components/forms';
export default function Page(){return <Shell title="Settings / Manual Entries" sub="Plans, allowances, renewals, tokens status, collector">
<div className="grid xl:grid-cols-2 gap-4"><Section title="Manual expense / subscription" sub="Saved to Neon when DATABASE_URL is set"><ExpenseForm/></Section>
<Section title="Provider connections" sub="Server-side env only, values never shown"><table><tbody>{[['Railway','RAILWAY_API_TOKEN'],['Neon','NEON_API_KEY'],['Clerk','CLERK_API_KEY'],['GitHub','GITHUB_TOKEN'],['Database','DATABASE_URL'],['Cron','CRON_SECRET']].map(r=><tr key={r[0]}><td><b>{r[0]}</b></td><td className="muted">{r[1]}</td><td><span className="badge">check /api/providers</span></td></tr>)}</tbody></table></Section></div>
<Section title="Collector" sub="Health + provider snapshot, stale-safe"><p className="muted">POST /api/collect or GET /api/cron with Authorization: Bearer CRON_SECRET. Vercel Cron can call it daily on free plan; external free uptime can ping /api/health.</p></Section>
</Shell>}
