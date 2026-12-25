interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none text-ink ${className}`}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2L22 12L12 22L2 12L12 2Z"
          stroke="#B87CFF"
          strokeWidth="2"
        />
        <path d="M12 7.5L16.5 12L12 16.5L7.5 12L12 7.5Z" fill="#F5F3EE" />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[0.94rem] font-semibold tracking-[0.16em] uppercase leading-none whitespace-nowrap">
        Fluxurious<span className="font-normal text-ink-muted ml-1">Tech.</span>
      </span>
    </span>
  );
}
