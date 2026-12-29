import Link from 'next/link';
import { Shell, KpiCard, Section } from '@/components/ui';
import { kpis, deployments, alerts, expenses } from '@/lib/demo';
import { LatencyChart, CostChart } from '@/components/charts';

const services: Array<[string, string, string, string]> = [
  ['Web App', 'release-desk-web', '99.98%', '182ms'],
  ['API', 'release-desk-api', '99.95%', '182ms'],
  ['Postgres / Neon', 'database-per-tenant', '100%', '12ms'],
  ['Clerk Auth', 'login / users', '100%', '—'],
];

export default function Page() {
  return (
    <Shell title="Overview"
      sub="Health, performance, database, GitHub, users and cost in one place">
      <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-3">
        {kpis.map(k => <KpiCard key={k.label} k={k} />)}
      </div>

      <div className="grid xl:grid-cols-3 gap-3 mt-3">
        <Section title="API latency" sub="p50 / p95 / p99 · last 24 hours"
          right={<span className="text-[13px]"><b className="font-semibold">182ms</b> <span className="muted">p95 now</span></span>}>
          <LatencyChart />
        </Section>

        <Section title="Recent deployments" sub="GitHub → Railway"
          right={<Link className="link" href="/github">View all</Link>}>
          {deployments.map(d => (
            <div key={d[0]} className="row-line flex justify-between gap-3 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="dot" />
                  <b className="font-semibold text-[13.5px]">{d[0]}</b>
                  <span className="faint text-xs">{d[4]}</span>
                </div>
                <div className="muted text-[12.5px] mt-0.5 pl-[15px] truncate">{d[1]}</div>
              </div>
              <div className="text-right flex-none">
                <div className="muted text-[12.5px]">{d[2]}</div>
                <span className="badge green mt-1">{d[3]}</span>
              </div>
            </div>
          ))}
        </Section>

        <Section title="Alerts" sub="Last 24 hours"
          right={<span className="badge red">3 active</span>}>
          {alerts.map(a => (
            <div key={a.id} className="row-line py-3">
              <div className="flex items-start gap-2">
                <span className={`dot mt-[7px] ${a.severity === 'critical' ? 'red' : a.severity === 'warning' ? 'amber' : 'grey'}`} />
                <div className="min-w-0">
                  <div className="font-medium text-[13.5px] leading-snug">{a.title}</div>
                  <div className="muted text-[12.5px] mt-0.5">
                    {a.detail} · {a.age} · <span className="faint">{a.source}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link className="link inline-block mt-2" href="/alerts">Manage alert rules</Link>
        </Section>
      </div>

      <div className="grid xl:grid-cols-2 gap-3 mt-3">
        <Section title="Service health" sub="Core services · updated 30s ago"
          right={<Link className="link" href="/health">Health details</Link>}>
          {services.map(s => (
            <div key={s[0]} className="row-line flex justify-between items-center gap-3 py-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="dot" />
                  <b className="font-semibold text-[13.5px]">{s[0]}</b>
                </div>
                <div className="muted text-[12.5px] pl-[15px]">{s[1]}</div>
              </div>
              <div className="flex items-center gap-3 text-[13px]">
                <span>{s[2]} <span className="muted">{s[3]}</span></span>
                <span className="badge green">Operational</span>
              </div>
            </div>
          ))}
        </Section>

        <Section title="Cost breakdown"
          sub="Forecast · manual/estimated until billing APIs connected"
          right={<Link className="link" href="/costs">Cost details</Link>}>
          <div className="grid md:grid-cols-2 items-center gap-2">
            <CostChart />
            <div>
              {expenses.slice(0, 5).map(e => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--text-2)]">{e.provider}</span>
                    <b className="font-semibold">${e.amount.toFixed(2)}</b>
                  </div>
                  <div className={`bar mt-1.5 ${e.usedPct >= 85 ? 'warn' : ''}`}>
                    <i style={{ width: `${e.usedPct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>
    </Shell>
  );
}
