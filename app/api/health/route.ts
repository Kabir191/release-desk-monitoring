import {healthCheck} from '@/lib/providers'; export async function GET(){const h=await healthCheck(); return Response.json({ok:h.ok,monitor:'release-desk-monitoring',target:h},{status:h.ok?200:503})}
