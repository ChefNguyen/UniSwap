import Link from 'next/link';
import type { ReactNode } from 'react';
import { Empty } from '../../components/ui';
import { AdminNav } from '../../features/admin-nav';
import { requireUser } from '../../lib/server';

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const viewer = await requireUser('/admin');
  if (viewer.role !== 'ADMIN') return <Empty title="Bạn không có quyền quản trị"><Link className="button" href="/">Về chợ</Link></Empty>;
  return <>
    <AdminNav />
    {children}
  </>;
}
