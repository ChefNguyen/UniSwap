export function SkeletonBar({ className = '' }: { className?: string }) {
  return <span className={`skeleton-bar ${className}`.trim()} aria-hidden="true" />;
}

export function SkeletonHeader() {
  return <div className="page-heading" aria-hidden="true">
    <div className="stack compact" style={{ width: 'min(100%, 340px)' }}>
      <SkeletonBar className="skeleton-title" />
      <SkeletonBar className="skeleton-line short" />
    </div>
  </div>;
}

export function SkeletonList({ rows = 4, label = 'Đang tải nội dung…' }: { rows?: number; label?: string }) {
  return <section className="stack" role="status" aria-label={label}>
    <SkeletonHeader />
    <div className="record-list">
      {Array.from({ length: rows }, (_, index) => <div className="panel stack compact" key={index}>
        <SkeletonBar className="skeleton-line medium" />
        <SkeletonBar className="skeleton-line short" />
      </div>)}
    </div>
  </section>;
}

export function SkeletonForm({ label = 'Đang tải biểu mẫu…' }: { label?: string }) {
  return <section className="narrow stack" role="status" aria-label={label}>
    <SkeletonHeader />
    <div className="panel stack">
      {Array.from({ length: 4 }, (_, index) => <div className="stack compact" key={index}>
        <SkeletonBar className="skeleton-label" />
        <SkeletonBar className="skeleton-input" />
      </div>)}
      <SkeletonBar className="skeleton-button" />
    </div>
  </section>;
}

export function SkeletonProfile() {
  return <section className="stack" role="status" aria-label="Đang tải hồ sơ…">
    <SkeletonHeader />
    <div className="columns">
      <div className="panel stack">
        {Array.from({ length: 4 }, (_, index) => <div className="stack compact" key={index}>
          <SkeletonBar className="skeleton-label" />
          <SkeletonBar className="skeleton-input" />
        </div>)}
      </div>
      <div className="panel stack">
        <SkeletonBar className="skeleton-line medium" />
        <SkeletonBar className="skeleton-input" />
        <SkeletonBar className="skeleton-input" />
        <SkeletonBar className="skeleton-input" />
      </div>
    </div>
  </section>;
}

export function SkeletonListingDetail() {
  return <section className="stack" role="status" aria-label="Đang tải chi tiết tin…">
    <SkeletonBar className="skeleton-label" />
    <div className="columns">
      <div className="skeleton-media panel" />
      <div className="panel stack">
        <SkeletonBar className="skeleton-label" />
        <SkeletonBar className="skeleton-title" />
        <SkeletonBar className="skeleton-line short" />
        <SkeletonBar className="skeleton-input" />
        <SkeletonBar className="skeleton-button" />
      </div>
    </div>
  </section>;
}

export function SkeletonMarket() {
  return <div className="market" role="status" aria-label="Đang tải danh sách tin…">
    <aside className="panel stack compact" aria-hidden="true">
      <SkeletonBar className="skeleton-label" />
      {Array.from({ length: 4 }, (_, index) => <SkeletonBar className="skeleton-input" key={index} />)}
      <SkeletonBar className="skeleton-button" />
    </aside>
    <section aria-hidden="true">
      <div className="market-categories">
        {Array.from({ length: 4 }, (_, index) => <SkeletonBar className="skeleton-pill" key={index} />)}
      </div>
      <div className="results-header">
        <div className="stack compact" style={{ width: '180px' }}>
          <SkeletonBar className="skeleton-line medium" />
          <SkeletonBar className="skeleton-line short" />
        </div>
        <SkeletonBar className="skeleton-pill" />
      </div>
      <div className="listing-grid">
        {Array.from({ length: 6 }, (_, index) => <article className="listing-card" key={index}>
          <div className="listing-image skeleton-card-image" />
          <div className="listing-copy">
            <SkeletonBar className="skeleton-label" />
            <SkeletonBar className="skeleton-line medium" />
            <SkeletonBar className="skeleton-line short" />
          </div>
        </article>)}
      </div>
    </section>
  </div>;
}
