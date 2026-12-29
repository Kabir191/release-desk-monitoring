
import {collectAll} from '@/lib/providers';
export async function GET(req:Request){const secret=process.env.CRON_SECRET; if(secret && req.headers.get('authorization')!==`Bearer ${secret}`) return Response.json({error:'unauthorized'},{status:401}); return Response.json({ok:true,data:await collectAll()})}
