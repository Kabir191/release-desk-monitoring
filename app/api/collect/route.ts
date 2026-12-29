
import {collectAll} from '@/lib/providers'; import {sql,hasDb} from '@/lib/db';
export async function GET(){return run()} export async function POST(){return run()}
async function run(){const data=await collectAll(); let saved=false;
 if(hasDb&&sql){try{await sql`insert into collector_state(collector,last_run_at,last_status,updated_at) values('all',now(),'ok',now()) on conflict(collector) do update set last_run_at=now(),last_status='ok',updated_at=now()`; saved=true}catch{}}
 return Response.json({ok:true,savedToNeon:saved,demoMode:!hasDb,data})}
