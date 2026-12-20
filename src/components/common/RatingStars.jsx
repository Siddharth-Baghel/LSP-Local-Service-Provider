import { Star } from 'lucide-react';

export function RatingStars({ rating = 0, count, size = 'sm', showValue = true }) {
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const textClass = size === 'md' ? 'text-sm' : 'text-xs';

  return (
    <span className={`inline-flex items-center gap-1 ${textClass} tabular-nums whitespace-nowrap`}>
      <Star
        className={`${iconClass} fill-[#D97706] text-[#D97706] shrink-0`}
        aria-hidden="true"
      />
      {showValue && (
        <span className="font-semibold text-[#0F172A]">
          {Number(rating) > 0 ? Number(rating).toFixed(1) : 'New'}
        </span>
      )}
      {typeof count === 'number' && (
        <span className="text-[#64748B]">({count})</span>
      )}
    </span>
  );
}
