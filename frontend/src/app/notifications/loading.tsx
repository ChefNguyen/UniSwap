import { SkeletonList } from '../../components/skeleton';

export default function NotificationsLoading() {
  return <SkeletonList rows={4} label="Đang tải thông báo…" />;
}
