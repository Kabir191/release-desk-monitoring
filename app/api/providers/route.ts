import {collectAll} from '@/lib/providers'; export async function GET(){return Response.json(await collectAll())}
