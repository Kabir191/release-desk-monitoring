
import {neon} from '@neondatabase/serverless';
export const hasDb=Boolean(process.env.DATABASE_URL);
export const sql=hasDb?neon(process.env.DATABASE_URL!):null;
export async function dbQuery<T=any>(strings:TemplateStringsArray,...vals:any[]):Promise<T[]|null>{
 if(!sql) return null; try{return await (sql as any)(strings,...vals) as T[]}catch{return null}}
