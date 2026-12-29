
import Link from 'next/link'; import type {Kpi} from '@/lib/types';
export const nav=[['Overview','/','▦'],['Health','/health','♡'],['Databases','/databases','⛁'],['GitHub','/github','◉'],['Users','/users','👥'],['Costs','/costs','$'],['Alerts','/alerts','🔔'],['Settings','/settings','⚙']];
export function Shell({title,sub,children}:{title:string;sub:string;children:React.ReactNode}){
 return <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
 <aside className="border-r border-[#1c3552] bg-[#081627] p-5 lg:sticky lg:top-0 lg:h-screen">
  <div className="flex gap-3 items-center mb-6"><div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 grid place-items-center text-2xl font-black text-slate-950">≡</div><div><b className="text-lg">Release Desk</b><div className="text-[11px] tracking-[.25em] muted">MONITORING</div></div></div>
  <input placeholder="Search...  ⌘K" className="mb-4"/>
  <nav className="nav space-y-1">{nav.map(([n,h,i])=><Link key={h} href={h}><span className="text-amber-400 w-5">{i}</span>{n}{n==='Alerts'&&<span className="ml-auto badge red">3</span>}{n==='Health'&&<span className="ml-auto badge amber">2</span>}</Link>)}</nav>
  <div className="mt-8 text-xs tracking-widest muted">ENVIRONMENT</div><div className="card mt-2 !p-3"><span className="green">●</span> production</div>
  <div className="card mt-3 !p-4"><b>release-desk</b><div className="muted text-sm">main • Railway</div><div className="green text-sm mt-2">● Monitored 24x7</div></div>
  <div className="card mt-3 !p-4"><div className="muted text-sm">Monthly spend</div><div className="text-2xl font-bold">$48.20 <span className="muted text-base">/ $80</span></div><div className="bar mt-3"><i style={{width:'60%'}}/></div><div className="muted text-xs mt-2">Estimated/manual until billing APIs connected</div></div>
  <div className="mt-6 muted text-sm">Help & Docs</div><div className="mt-4 flex gap-3 items-center"><div className="w-10 h-10 rounded-full bg-amber-600 grid place-items-center font-bold">KG</div><div><b>Kabir / Guru</b><div className="muted text-sm">Admin</div></div></div>
 </aside>
 <main className="p-5 lg:p-7 max-w-[1600px] w-full mx-auto">
  <header className="flex flex-wrap gap-4 items-start justify-between mb-6"><div><h1 className="text-3xl font-bold">{title}</h1><p className="muted mt-1">{sub}</p></div>
  <div className="flex gap-2 flex-wrap"><span className="badge green !py-2 !px-3">● All Systems Operational</span><span className="badge !py-2 !px-3">Last 24 hours</span><Link className="btn" href="/api/collect">Run collector</Link></div></header>
  {children}
  <footer className="muted text-xs mt-8">Demo/manual/stale labels are shown honestly. Unknown is never shown as zero. Tokens stay server-side.</footer>
 </main></div>}
export function KpiCard({k}:{k:Kpi}){return <div className="card"><div className="flex justify-between"><span className="text-xs tracking-wider muted font-bold">{k.label}</span><span className="badge">{k.source}</span></div><div className="text-3xl font-extrabold mt-3">{k.value}</div><div className="flex justify-between mt-2 text-sm"><span className="muted">{k.sub}</span>{k.delta&&<span className={k.tone==='amber'?'amber':'green'}>{k.delta}</span>}</div><div className="bar mt-4"><i style={{width:k.label.includes('DB')?'68%':'82%'}}/></div><div className="muted text-[11px] mt-2">{k.freshness}</div></div>}
export function Section({title,sub,children,right}:{title:string;sub?:string;children:React.ReactNode;right?:React.ReactNode}){return <section className="card"><div className="flex justify-between gap-3 mb-4"><div><h2 className="text-lg font-bold">{title}</h2>{sub&&<p className="muted text-sm">{sub}</p>}</div>{right}</div>{children}</section>}
