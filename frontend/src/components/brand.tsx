export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <span className={compact ? 'brand-lockup compact' : 'brand-lockup'}>
    <svg
      className="brand-svg"
      viewBox="0 0 32 32"
      width={compact ? 28 : 34}
      height={compact ? 28 : 34}
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#B84A27" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="8.5" stroke="#963A1D" />
      <path
        d="M9.5 11.5h9.5a2 2 0 0 1 2 2v8a1 1 0 0 1-1 1H10.5a2 2 0 0 1-2-2v-8a1 1 0 0 1 1-1Z"
        stroke="#FAF8F4"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 8.5h8.5a2 2 0 0 1 2 2v7.5"
        stroke="#F4E1D9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 15.8h5.6m-1.8-1.9 1.9 1.9-1.9 1.9"
        stroke="#E6B85C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="8.5" r="2.1" fill="#E6B85C" />
    </svg>
    <span className="brand-words">
      <span className="brand-title">UniSwap</span>
      {!compact && <span className="brand-sub">Chợ sinh viên</span>}
    </span>
  </span>;
}
