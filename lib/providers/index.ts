
// Server-side only adapters. Tokens never reach browser. Missing token => unavailable/manual, never fake zero.
async function j(url:string,init:RequestInit={}){const r=await fetch(url,{...init,cache:'no-store'}); if(!r.ok) throw new Error(`${r.status}`); return r.json()}
export async function railway(){const t=process.env.RAILWAY_API_TOKEN; if(!t) return {source:'unavailable',reason:'RAILWAY_API_TOKEN missing'};
 const q=`query($id:String!){project(id:$id){id name services{edges{node{id name deployments(first:5){edges{node{id status createdAt}}}}}}}}`;
 try{return {source:'provider',data:await j('https://backboard.railway.com/graphql/v2',{method:'POST',headers:{Authorization:`Bearer ${t}`,'Content-Type':'application/json'},body:JSON.stringify({query:q,variables:{id:process.env.RAILWAY_PROJECT_ID}})})}}catch(e:any){return {source:'unavailable',reason:e.message}}}
export async function neonApi(){const t=process.env.NEON_API_KEY; if(!t) return {source:'unavailable',reason:'NEON_API_KEY missing'};
 try{const id=process.env.NEON_PROJECT_ID; return {source:'provider',data:await j(id?`https://console.neon.tech/api/v2/projects/${id}`:'https://console.neon.tech/api/v2/projects',{headers:{Authorization:`Bearer ${t}`,Accept:'application/json'}})}}catch(e:any){return {source:'unavailable',reason:e.message}}}
export async function clerkApi(){const t=process.env.CLERK_API_KEY||process.env.CLERK_SECRET_KEY; if(!t) return {source:'unavailable',reason:'CLERK_API_KEY missing'};
 try{return {source:'provider',users:await j('https://api.clerk.com/v1/users/count',{headers:{Authorization:`Bearer ${t}`}})}}catch(e:any){return {source:'unavailable',reason:e.message}}}
export async function githubApi(){const t=process.env.GITHUB_TOKEN; const o=process.env.GITHUB_OWNER||'Kabir191'; const r=process.env.GITHUB_REPO||'release-desk-app-D';
 const h:any={Accept:'application/vnd.github+json'}; if(t)h.Authorization=`Bearer ${t}`;
 try{const [prs,runs]=await Promise.all([j(`https://api.github.com/repos/${o}/${r}/pulls?state=open&per_page=20`,{headers:h}),j(`https://api.github.com/repos/${o}/${r}/actions/runs?per_page=10`,{headers:h})]); return {source:'provider',prs,runs}}catch(e:any){return {source:'unavailable',reason:e.message}}}
export async function healthCheck(){const base=process.env.MONITOR_TARGET_URL||'https://releasedesk-test.up.railway.app'; const path=process.env.MONITOR_HEALTH_PATH||'/'; const start=Date.now();
 try{const r=await fetch(base+path,{cache:'no-store',redirect:'manual'}); return {source:'provider',ok:r.status<500,status:r.status,ms:Date.now()-start,url:base+path,at:new Date().toISOString()}}catch(e:any){return {source:'unavailable',ok:false,ms:Date.now()-start,reason:e.message,at:new Date().toISOString()}}}
export async function collectAll(){const [railwayData,neonData,clerkData,githubData,health]=await Promise.all([railway(),neonApi(),clerkApi(),githubApi(),healthCheck()]); return {at:new Date().toISOString(),health,railway:railwayData,neon:neonData,clerk:clerkData,github:githubData}}
