import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandLogo } from '../components/brand';
import { Navigation } from '../features/navigation';
import { sessionUser } from '../lib/server';
import './globals.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: { default: 'UniSwap · Chợ đồ cũ sinh viên', template: '%s · UniSwap' },
  description: 'Mua bán giáo trình, đồ ký túc xá và đồ dùng sinh viên gần trường.',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await sessionUser();
  return <html lang="vi" className={beVietnamPro.variable}><body>
    <a href="#main" className="skip-link">Đến nội dung chính</a>
    <Navigation user={user} />
    <main id="main" className="container" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <BrandLogo compact />
          <p className="muted">Trao đổi giáo trình, đồ ký túc xá và thiết bị học tập quanh trường.</p>
        </div>
        <nav className="footer-links" aria-label="Liên kết chân trang">
          <Link href="/">Khám phá chợ</Link>
          <Link href="/sell">Đăng tin bán</Link>
          <Link href="/inbox">Hộp thư</Link>
          <Link href="/me">Tài khoản</Link>
        </nav>
      </div>
    </footer>
  </body></html>;
}
