import { Suspense, type ReactNode } from 'react';
import { requireAdminSession } from '@/lib/auth-utils';

async function AdminContent({ children }: { children: ReactNode }) {
  await requireAdminSession();
  return children;
}

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AdminContent>{children}</AdminContent>
    </Suspense>
  );
}
