
import {sql,hasDb} from '@/lib/db';
export async function POST(req:Request){const {id}=await req.json(); if(hasDb&&sql){try{await sql`update incidents set status='acknowledged',acknowledged_at=now() where id=${id}::uuid`}catch{}} return Response.json({ok:true,id,acknowledged:true,demoMode:!hasDb})}
