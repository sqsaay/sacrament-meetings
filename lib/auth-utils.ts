import { redirect } from 'next/navigation';
import { auth } from '@/auth';

export async function isAdminSession(): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    return false;
  }

  const session = await auth();
  return session?.user?.email?.toLowerCase() === adminEmail.trim().toLowerCase();
}

export async function requireAdminSession(): Promise<void> {
  if (!(await isAdminSession())) {
    redirect('/login');
  }
}
