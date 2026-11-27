import { SkeletonList } from '../../components/skeleton';

export default function AdminLoading() {
  return <SkeletonList rows={3} label="Đang tải trang quản trị…" />;
}
