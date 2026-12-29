
import './globals.css'; import {ClerkProvider} from '@clerk/nextjs';
export const metadata={title:'Release Desk Monitoring',description:'Health, performance, DB, GitHub, users, costs and alerts'};
export default function Root({children}:{children:React.ReactNode}){
 const key=process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
 return <html lang="en"><body>{key?<ClerkProvider publishableKey={key}>{children}</ClerkProvider>:children}</body></html>}
