
import {Shell,KpiCard,Section} from '@/components/ui'; import {kpis,alerts,expenses,tenants,prs} from '@/lib/demo'; import {LatencyChart,CostChart,GrowthChart} from '@/components/charts'; import {ExpenseForm,AckButton} from '@/components/forms';
export default function Page(){return <Shell title="GitHub & CI" sub="Open/stale PRs, failed checks, Actions minutes and allowance">
<div className="grid md:grid-cols-4 gap-4">{[['OPEN PRS','44','Repo D review queue'],['ACTIONS MINUTES','842','allowance manual/API'],['MAIN CI','Green','latest demo'],['STALE PRS','10','no update > 7d']].map(x=><div key={x[0]} className="card"><div className="muted text-xs font-bold">{x[0]}</div><div className="text-3xl font-extrabold mt-3">{x[1]}</div><div className="muted text-sm">{x[2]}</div></div>)}</div>
<div className="card mt-4"><h2 className="font-bold text-lg">Pull requests</h2><table><thead><tr><th>PR</th><th>Title</th><th>Status</th><th>Age</th></tr></thead><tbody>{prs.map(p=><tr key={p[0]}>{p.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table><p className="muted text-sm mt-3">Live data via GITHUB_TOKEN + GITHUB_OWNER/GITHUB_REPO server adapter.</p></div>
</Shell>}
