'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sections = [
  { path: '/admin', title: 'Thống kê' },
  { path: '/admin/reports', title: 'Báo cáo' },
  { path: '/admin/listings', title: 'Tin đăng' },
  { path: '/admin/users', title: 'Tài khoản' },
  { path: '/admin/categories', title: 'Danh mục' },
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return <nav className="admin-nav" aria-label="Điều hướng quản trị">
    {sections.map(({ path, title }) => {
      const active = path === '/admin' ? pathname === '/admin' : pathname.startsWith(path);
      return <Link className={active ? 'active' : undefined} key={path} href={path} aria-current={active ? 'page' : undefined}>{title}</Link>;
    })}
  </nav>;
}
