
import {Shell,KpiCard,Section} from '@/components/ui'; import {kpis,alerts,expenses,tenants,prs} from '@/lib/demo'; import {LatencyChart,CostChart,GrowthChart} from '@/components/charts'; import {ExpenseForm,AckButton} from '@/components/forms';
export default function Page(){return <Shell title="Health & Performance" sub="Uptime, Railway deployments, API latency, errors, incidents">
<div className="grid md:grid-cols-4 gap-4">{kpis.slice(0,4).map(k=><KpiCard key={k.label} k={k}/>)}</div>
<div className="grid xl:grid-cols-2 gap-4 mt-4"><Section title="API Latency" sub="p50/p95/p99, target 300ms"><LatencyChart/></Section><Section title="Request Volume" sub="Requests per hour"><GrowthChart/></Section></div>
<div className="card mt-4"><h2 className="font-bold text-lg mb-3">Slowest / failing endpoints</h2><table><thead><tr><th>Endpoint</th><th>p95</th><th>Error %</th><th>Requests</th><th>Source</th></tr></thead><tbody>{[['/api/releases','182ms','0.12%','12.4k'],['/api/documents','240ms','0.20%','3.1k'],['/api/master-data','96ms','0.03%','8.7k']].map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td><span className="badge">demo</span></td></tr>)}</tbody></table></div>
</Shell>}
