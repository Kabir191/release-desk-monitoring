
import {Shell,KpiCard,Section} from '@/components/ui'; import {kpis,alerts,expenses,tenants,prs} from '@/lib/demo'; import {LatencyChart,CostChart,GrowthChart} from '@/components/charts'; import {ExpenseForm,AckButton} from '@/components/forms';
export default function Page(){return <Shell title="Auth & Users" sub="Clerk registered, active and billable monthly retained users">
<div className="grid md:grid-cols-4 gap-4">{[['REGISTERED USERS','128','Clerk API/manual'],['ACTIVE 30D','86','manual until verified'],['BILLABLE MRU','—','exact API validation required'],['ALLOWANCE','50,000','free MRU reference']].map(x=><div key={x[0]} className="card"><div className="muted text-xs font-bold">{x[0]}</div><div className="text-3xl font-extrabold mt-3">{x[1]}</div><div className="muted text-sm">{x[2]}</div></div>)}</div>
<Section title="Users per tenant" sub="Aggregate only, no personal data"><table><thead><tr><th>Tenant</th><th>Users</th><th>Growth</th></tr></thead><tbody>{tenants.map(t=><tr key={t[0]}><td>{t[0]}</td><td>{t[3]}</td><td>{t[4]}</td></tr>)}</tbody></table></Section>
</Shell>}
