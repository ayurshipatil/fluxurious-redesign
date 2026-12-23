interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ tone = 'dark', className = '' }: BrandMarkProps) {
  const ink = tone === 'dark' ? '#111114' : '#F6F4EF';
  const diamond = tone === 'dark' ? '#6418C3' : '#C892FF';

  return (
    <span
      className={`inline-flex items-center gap-2 select-none ${className}`}
      style={{ color: ink }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z"
          stroke={diamond}
          strokeWidth="2.2"
        />
        <path d="M12 8.2L15.8 12L12 15.8L8.2 12L12 8.2Z" fill={ink} />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[0.95rem] font-bold tracking-[0.14em] uppercase leading-none whitespace-nowrap">
        Fluxurious<span className="font-normal opacity-70 ml-1">Tech.</span>
      </span>
    </span>
  );
}
