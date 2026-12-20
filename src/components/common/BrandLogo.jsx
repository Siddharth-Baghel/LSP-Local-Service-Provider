export function BrandLogo({ inverted = false, size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-[19px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        className={`${iconSize} shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={inverted ? '#FFFFFF' : '#1A2250'}
        />
        {/* Interlocking abstract connection nodes representing people and local skills */}
        <path
          d="M11 22.5C11 17.8 14.4 14.5 18.8 14.5C21.5 14.5 23.6 15.8 25 17.8"
          stroke={inverted ? '#1A2250' : '#FFFFFF'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M25 13.5C25 18.2 21.6 21.5 17.2 21.5C14.5 21.5 12.4 20.2 11 18.2"
          stroke="#14B8A6"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="11.2" cy="12" r="2.2" fill="#14B8A6" />
        <circle cx="24.8" cy="24" r="2.2" fill={inverted ? '#1A2250' : '#FFFFFF'} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight ${textSize} ${
            inverted ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          Skillora
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium mt-1 ${
              inverted ? 'text-slate-300' : 'text-[#64748B]'
            }`}
          >
            Local Talent. Real Connections.
          </span>
        )}
      </span>
    </span>
  );
}
