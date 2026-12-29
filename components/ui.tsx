'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Kpi } from '@/lib/types';

/* Thin line icons (Lucide-style paths), 16px, currentColor. No emoji. */
const I = ({ d, children }: { d?: string; children?: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);
const icons: Record<string, React.ReactNode> = {
  Overview: <I><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></I>,
  Health: <I d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  Databases: <I><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></I>,
  GitHub: <I><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6"/><path d="M18 11a9 9 0 0 1-9 7"/></I>,
  Users: <I><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></I>,
  Costs: <I><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></I>,
  Alerts: <I><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></I>,
  Settings: <I><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></I>,
};

export const nav: Array<[string, string]> = [
  ['Overview', '/'], ['Health', '/health'], ['Databases', '/databases'],
  ['GitHub', '/github'], ['Users', '/users'], ['Costs', '/costs'],
  ['Alerts', '/alerts'], ['Settings', '/settings'],
];
const counts: Record<string, [string, string]> = {
  Health: ['2', 'warn'], Alerts: ['3', 'bad'],
};

export function Shell({ title, sub, children }:
  { title: string; sub: string; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[232px_1fr]">
      <aside className="border-r border-[var(--line)] bg-[var(--sidebar)] px-3 py-4 lg:sticky lg:top-0 lg:h-screen flex flex-col">
        <div className="flex gap-2.5 items-center px-1.5 mb-5">
          <div className="w-7 h-7 rounded-md bg-[#1d2025] border border-[var(--line)] grid place-items-center text-[var(--text-2)]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <div className="leading-tight">
            <div className="text-[13.5px] font-semibold">Release Desk</div>
            <div className="text-[11px] muted">Monitoring</div>
          </div>
        </div>

        <div className="relative mb-4">
          <input placeholder="Search" className="!py-1.5 !pr-12" />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] faint border border-[var(--line)] rounded px-1">⌘K</span>
        </div>

        <nav className="nav space-y-0.5">
          {nav.map(([n, h]) => (
            <Link key={h} href={h} className={path === h ? 'active' : ''}>
              {icons[n]}{n}
              {counts[n] && <span className={`nav-count ${counts[n][1]}`}>{counts[n][0]}</span>}
            </Link>
          ))}
        </nav>

        <div className="mt-7 px-1.5">
          <div className="stat-label mb-2">Environment</div>
          <div className="flex items-center gap-2 text-[13px]">
            <span className="dot" /> production
            <span className="muted text-xs ml-auto">Railway · main</span>
          </div>
          <div className="muted text-xs mt-1.5 pl-[15px]">Monitored 24×7 · demo data</div>
        </div>

        <div className="mt-6 px-1.5">
          <div className="flex justify-between text-[13px]">
            <span className="muted">Monthly spend</span>
            <span><b className="font-semibold">$48.20</b> <span className="muted">/ $80</span></span>
          </div>
          <div className="bar mt-2"><i style={{ width: '60%' }} /></div>
          <div className="muted text-[11px] mt-1.5">Estimated/manual until billing APIs connected</div>
        </div>

        <div className="mt-auto pt-6">
          <div className="flex gap-2.5 items-center px-1.5 border-t border-[var(--line-soft)] pt-4">
            <div className="w-7 h-7 rounded-full bg-[#262a31] grid place-items-center text-[11px] font-semibold text-[var(--text-2)]">KG</div>
            <div className="leading-tight">
              <div className="text-[13px] font-medium">Kabir / Guru</div>
              <div className="text-[11px] muted">Admin</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="px-5 py-5 lg:px-7 lg:py-6 max-w-[1560px] w-full mx-auto min-w-0">
        <header className="flex flex-wrap gap-3 items-center justify-between mb-5">
          <div>
            <h1 className="text-[20px] font-semibold tracking-[-0.01em] leading-tight">{title}</h1>
            <p className="muted text-[13px] mt-0.5">{sub}</p>
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            <span className="badge !py-1.5 !px-2.5"><span className="dot" /> All systems operational</span>
            <span className="badge !py-1.5 !px-2.5">Last 24 hours</span>
            <Link className="btn btn-primary" href="/api/collect">Run collector</Link>
          </div>
        </header>
        {children}
        <footer className="faint text-[11.5px] mt-7">
          Demo / manual / stale labels are shown honestly. Unknown is never shown as zero. Tokens stay server-side.
        </footer>
      </main>
    </div>
  );
}

export function KpiCard({ k }: { k: Kpi }) {
  const pct = k.label.includes('DB') ? 68 : 82;
  const barTone = k.tone === 'amber' ? 'warn' : k.tone === 'red' ? 'bad' : '';
  return (
    <div className="card">
      <div className="flex justify-between items-start gap-2">
        <span className="stat-label">{k.label}</span>
        <span className="faint text-[11px]">{k.source}</span>
      </div>
      <div className="stat-value">{k.value}</div>
      <div className="flex justify-between gap-2 mt-1 text-[12.5px]">
        <span className="muted">{k.sub}</span>
        {k.delta && <span className={k.tone === 'amber' ? 'amber' : 'green'}>{k.delta}</span>}
      </div>
      <div className={`bar mt-3.5 ${barTone}`}><i style={{ width: `${pct}%` }} /></div>
      <div className="faint text-[11px] mt-2">{k.freshness}</div>
    </div>
  );
}

export function Section({ title, sub, children, right }:
  { title: string; sub?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="card">
      <div className="flex justify-between items-start gap-3 mb-3">
        <div>
          <h2 className="panel-title">{title}</h2>
          {sub && <p className="panel-sub">{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}
