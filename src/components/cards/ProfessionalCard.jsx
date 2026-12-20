import { Link } from 'react-router-dom';
import { BadgeCheck, Bookmark, MapPin } from 'lucide-react';
import { ProAvatar } from '../common/ProAvatar';
import { RatingStars } from '../common/RatingStars';
import { formatCurrency } from '../../utils/formatters';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useToast } from '../../hooks/useToast';

export function ProfessionalCard({ professional, onContact, variant = 'explore' }) {
  const { savedIds, toggleSaveProfessional } = useMarketplace();
  const { showToast } = useToast();
  const isSaved = savedIds.includes(professional.id);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleSaveProfessional(professional.id);
    showToast(
      added ? `Saved ${professional.name} to your list.` : `Removed ${professional.name} from saved.`,
      added ? 'success' : 'info'
    );
  };

  const handleContact = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onContact?.(professional);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E4E7EC] rounded-2xl overflow-hidden transition-all duration-200 hover:border-[#CBD2E1] hover:shadow-card-hover">
      <div className="p-5 flex-1 flex flex-col">
        {/* Top row: Avatar, Identity, Save */}
        <div className="flex items-start gap-3.5 mb-4">
          <Link to={`/professionals/${professional.id}`} className="shrink-0">
            <ProAvatar
              name={professional.name}
              src={professional.avatar}
              tone={professional.avatarTone}
              size="lg"
              className="w-14 h-14 ring-1 ring-black/5"
            />
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <Link
                to={`/professionals/${professional.id}`}
                className="inline-flex items-center gap-1.5 min-w-0 group/name"
              >
                <h3 className="text-[15px] font-semibold text-[#0F172A] truncate group-hover/name:text-[#1A2250] transition-colors">
                  {professional.name}
                </h3>
                {professional.verified && (
                  <BadgeCheck
                    className="w-4 h-4 text-[#0F766E] shrink-0"
                    title="Verified Professional"
                    aria-label="Verified"
                  />
                )}
              </Link>

              <button
                type="button"
                onClick={handleSave}
                aria-label={isSaved ? 'Remove from saved' : 'Save professional'}
                className={`p-1.5 -mt-1 -mr-1.5 rounded-lg transition-colors shrink-0 ${
                  isSaved
                    ? 'text-[#1A2250] bg-[#F3F4FA]'
                    : 'text-[#94A3B8] hover:text-[#1A2250] hover:bg-[#F2F4F7]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#1A2250]' : ''}`} />
              </button>
            </div>

            <p className="text-[13px] font-medium text-[#475569] truncate mt-0.5">
              {professional.title}
            </p>

            <div className="flex items-center gap-2 mt-1.5 text-xs text-[#64748B] tabular-nums">
              <RatingStars rating={professional.rating} count={professional.reviewCount} />
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{professional.experience} yrs exp</span>
            </div>
          </div>
        </div>

        {/* Short Bio */}
        <p className="text-[13.5px] text-[#475569] leading-relaxed line-clamp-2 mb-4">
          {professional.shortBio}
        </p>

        {/* Clean unboxed location & availability metadata */}
        <div className="mt-auto pt-3.5 border-t border-[#F1F5F9] space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 text-[#475569]">
            <span className="inline-flex items-center gap-1 min-w-0 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
              <span className="truncate">{professional.area}, {professional.city}</span>
            </span>
            <span className="text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
              {professional.distanceKm.toFixed(1)} km away
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className={professional.available ? 'text-[#0F766E] font-medium' : 'text-[#64748B]'}>
              {professional.availabilityLabel || (professional.available ? 'Available' : 'Currently booked')}
            </span>
            <span className="text-[#0F172A] tabular-nums whitespace-nowrap">
              <span className="text-[#64748B] font-normal">From </span>
              <span className="font-semibold">{formatCurrency(professional.startingPrice)}</span>
              <span className="text-[#64748B] font-normal">/{professional.priceUnit}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Actions footer */}
      <div
        className={`px-5 pb-5 flex items-center gap-2.5 ${
          variant === 'featured' ? '' : ''
        }`}
      >
        <Link
          to={`/professionals/${professional.id}`}
          className="flex-1 text-center px-3.5 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-lg transition-colors whitespace-nowrap"
        >
          View Profile
        </Link>
        {variant === 'explore' && onContact && (
          <button
            type="button"
            onClick={handleContact}
            className="flex-1 text-center px-3.5 py-2 text-xs font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors whitespace-nowrap"
          >
            {professional.engagementType === 'booking' ? 'Book Now' : 'Send Enquiry'}
          </button>
        )}
      </div>
    </article>
  );
}
