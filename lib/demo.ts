
import type {Alert,Expense,Kpi} from './types';
export const demoMode=!process.env.DATABASE_URL;
export const kpis:Kpi[]=[
{label:'APP UPTIME',value:'99.98%',sub:'30d • 8m downtime',delta:'▲ 0.02%',tone:'green',source:'demo',freshness:'demo'},
{label:'RAILWAY DEPLOYMENT',value:'Healthy',sub:'latest • Success',delta:'Success',tone:'green',source:'demo',freshness:'demo'},
{label:'API P95',value:'182ms',sub:'Target < 300ms',delta:'▼ 24ms',tone:'green',source:'demo',freshness:'demo'},
{label:'ERROR RATE',value:'0.12%',sub:'1,284 req / 24h',delta:'▼ 0.08%',tone:'green',source:'demo',freshness:'demo'},
{label:'DB SPACE',value:'68%',sub:'13.6 GB of 20 GB',delta:'▲ 4%',tone:'amber',source:'demo',freshness:'demo'},
{label:'MONTHLY COST FORECAST',value:'$52.40',sub:'vs $54.10 last month',delta:'▼ 3.1%',tone:'green',source:'estimated',freshness:'manual/demo'}];
export const latency=Array.from({length:25},(_,i)=>({t:`${String(i).padStart(2,'0')}:00`,p50:80+Math.round(18*Math.sin(i/3)),p95:175+Math.round(28*Math.sin(i/4+1)),p99:260+Math.round(40*Math.cos(i/5)),errors:+(0.1+0.08*Math.abs(Math.sin(i))).toFixed(2),req:900+i*18}));
export const deployments=[['v2.4.1','feat: checkout retry logic','12m ago','Production','a3f9c2e'],['v2.4.0','fix: webhook signature check','2h ago','Production','a1b8e04'],['v2.3.9','chore: bump dependencies','Yesterday','Production','7c2d91f']];
export const alerts:Alert[]=[
{id:'a1',severity:'critical',title:'High API latency on /api/orders',detail:'p95 > 300ms for 4m',age:'12m ago',source:'demo'},
{id:'a2',severity:'warning',title:'DB storage above 65%',detail:'Postgres • 13.6 GB / 20 GB',age:'1h ago',source:'demo'},
{id:'a3',severity:'info',title:'GitHub Actions delayed',detail:'Queue time 3m 12s',age:'3h ago',source:'demo'}];
export const expenses:Expense[]=[
{id:'e1',provider:'Railway',plan:'Usage',amount:28.6,currency:'USD',allowance:'compute/network',usedPct:80,renewal:'Monthly',source:'estimated'},
{id:'e2',provider:'Neon',plan:'Free/Launch',amount:9.8,currency:'USD',allowance:'100 CU-hours • storage',usedPct:68,renewal:'Monthly',source:'estimated'},
{id:'e3',provider:'Clerk',plan:'Free',amount:0,currency:'USD',allowance:'50,000 MRU',usedPct:12,renewal:'Monthly',source:'manual'},
{id:'e4',provider:'GitHub',plan:'Free/Pro',amount:4.2,currency:'USD',allowance:'Actions minutes',usedPct:42,renewal:'Monthly',source:'estimated'},
{id:'e5',provider:'ChatGPT',plan:'Plus/Team',amount:20,currency:'USD',allowance:'manual',usedPct:0,renewal:'Set date',source:'manual'},
{id:'e6',provider:'Claude / Anthropic',plan:'Subscription/API separate',amount:20,currency:'USD',allowance:'manual',usedPct:0,renewal:'Set date',source:'manual'},
{id:'e7',provider:'Muse',plan:'Subscription',amount:0,currency:'USD',allowance:'manual',usedPct:0,renewal:'Set date',source:'manual'},
{id:'e8',provider:'Jira / Confluence',plan:'Atlassian',amount:0,currency:'USD',allowance:'seats manual',usedPct:0,renewal:'Set date',source:'manual'}];
export const tenants=[['Kavish Org','4.8 GB','1.9 GB docs','42 users','+8% / 30d'],['Kavin Org','3.1 GB','1.2 GB docs','28 users','+5% / 30d'],['Test1','0.7 GB','0.2 GB docs','9 users','+1% / 30d']];
export const prs=[['#706','Monitoring/alert fixes','READY FOR REWORK','2d'],['#705','Seven record types','Merged / live Test','—'],['#650','Scope screens','Waiting Guru/Kabir','stale']];
