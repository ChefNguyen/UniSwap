import Link from 'next/link';
import { Icon } from '../../components/icons';
import { PageHeader, Rating } from '../../components/ui';
import { Logout } from '../../features/auth';
import { ProfileForm } from '../../features/profile';
import type { School } from '../../lib/model';
import { requireUser, serverGet } from '../../lib/server';

export const metadata = { title: 'Cá nhân', robots: { index: false, follow: false } };

export default async function MyProfilePage() {
  const user = await requireUser('/me');
  const schools = await serverGet<School[]>('/schools');
  return <>
    <PageHeader title="Cá nhân" />
    <div className="columns">
      <ProfileForm user={user} schools={schools} />
      <aside className="panel stack">
        <div className="person"><span className="avatar" aria-hidden="true">{user.displayName.slice(0, 1).toLocaleUpperCase('vi')}</span><div><h2>{user.displayName}</h2><p className="muted">{user.email}</p></div></div>
        <Rating average={user.averageRating} count={user.reviewCount} />
        <nav className="account-links" aria-label="Quản lý tài khoản">
          {user.role === 'ADMIN' ? <Link href="/admin"><Icon name="filter" width={18} height={18} />Quản trị</Link> : <>
            <Link href={`/users/${user.id}`}><Icon name="user" width={18} height={18} />Xem hồ sơ công khai</Link>
            <Link href="/me/listings"><Icon name="shop" width={18} height={18} />Tin của tôi</Link>
            <Link href="/me/reservations"><Icon name="calendar" width={18} height={18} />Giao dịch của tôi</Link>
            <Link href="/me/saved"><Icon name="heart" width={18} height={18} />Đã lưu và theo dõi</Link>
            <Link href="/notifications"><Icon name="bell" width={18} height={18} />Thông báo</Link>
          </>}
        </nav>
        <div><Logout /></div>
      </aside>
    </div>
  </>;
}
