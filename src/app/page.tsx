import { verifySession } from '@/lib/dal';
import { redirect } from 'next/navigation';

export default async function Home() {
  const user = await verifySession();
  
  if (user) {
    redirect('/dashboard');
  } else {
    redirect('/login');
  }
}
