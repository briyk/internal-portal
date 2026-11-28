interface BrandMarkProps {
  label: string;
  className: string;
}

export function BrandMark({ label, className }: BrandMarkProps) {
  return (
    <span className={className}>
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        className="size-3/4 text-gold-400"
      >
        <rect x="11" y="11" width="26" height="26" />
        <rect
          x="11"
          y="11"
          width="26"
          height="26"
          transform="rotate(45 24 24)"
        />
        <circle cx="24" cy="24" r="5" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}
