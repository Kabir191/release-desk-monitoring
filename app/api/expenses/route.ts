
import {sql,hasDb} from '@/lib/db'; import {expenses} from '@/lib/demo';
export async function GET(){ if(hasDb&&sql){try{const rows=await sql`select * from expense_entries order by created_at desc limit 100`; return Response.json({source:'provider',rows})}catch{}} return Response.json({source:'demo',rows:expenses})}
export async function POST(req:Request){const b=await req.json(); if(!b.provider||b.amount===undefined) return Response.json({error:'provider and amount required'},{status:400});
 if(hasDb&&sql){try{await sql`insert into expense_entries(provider,amount,currency,used_pct,source,note) values(${b.provider},${Number(b.amount)},${b.currency||'USD'},${Number(b.usedPct||0)},'manual',${b.note||null})`; return Response.json({ok:true,saved:true})}catch(e:any){return Response.json({ok:false,error:e.message},{status:500})}}
 return Response.json({ok:true,saved:false,demoMode:true,message:'DATABASE_URL missing; entry validated but not persisted'})}
