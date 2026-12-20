import { useState } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { RatingStars } from '../../components/common/RatingStars';
import { formatDate } from '../../utils/formatters';

export function ProReviewsPage() {
  const { currentUser } = useAuth();
  const { getProfessionalById, getReviewsForPro, replyToReview } = useMarketplace();
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);
  const proReviews = getReviewsForPro(proId);

  const [drafts, setDrafts] = useState({});

  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = proReviews.filter((r) => Math.round(r.rating) === stars).length;
    const pct = proReviews.length > 0 ? Math.round((count / proReviews.length) * 100) : 0;
    return { stars, count, pct };
  });

  const handleReply = (revId) => {
    const text = (drafts[revId] || '').trim();
    if (!text) return;
    replyToReview(revId, text);
    setDrafts((prev) => ({ ...prev, [revId]: '' }));
    showToast(language === 'hi' ? 'सार्वजनिक उत्तर पोस्ट हो गया।' : 'Public reply posted.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Analytics summary */}
      <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 text-center md:text-left md:border-r border-[#F1F5F9] pr-4">
          <p className="text-4xl font-bold text-[#0F172A] tabular-nums">
            {pro?.rating > 0 ? pro.rating.toFixed(1) : 'New'}
          </p>
          <div className="mt-1 flex justify-center md:justify-start">
            <RatingStars rating={pro?.rating || 0} count={pro?.reviewCount || 0} size="md" showValue={false} />
          </div>
          <p className="text-xs text-[#64748B] mt-1 tabular-nums">
            {language === 'hi'
              ? `कुल ${pro?.reviewCount || 0} ग्राहक समीक्षाओं पर आधारित`
              : `Based on ${pro?.reviewCount || 0} total client reviews`}
          </p>
        </div>

        <div className="md:col-span-8 space-y-2">
          {distribution.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs tabular-nums">
              <span className="w-10 inline-flex items-center gap-1 text-[#475569]">
                {row.stars} <Star className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
              </span>
              <div className="flex-1 h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                <div className="h-full bg-[#1A2250] rounded-full" style={{ width: `${row.pct}%` }} />
              </div>
              <span className="w-8 text-right text-[#64748B]">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review list */}
      <div className="space-y-4">
        {proReviews.map((rev) => (
          <div key={rev.id} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">{rev.authorName}</p>
                <p className="text-xs text-[#64748B]">
                  {rev.authorRole} · {formatDate(rev.date)}
                </p>
              </div>
              <RatingStars rating={rev.rating} />
            </div>

            <p className="text-sm text-[#475569] leading-relaxed">{rev.comment}</p>

            {rev.reply ? (
              <div className="p-3 bg-[#F8F9FB] rounded-lg text-xs text-[#334155]">
                <span className="font-semibold text-[#1A2250]">
                  {language === 'hi' ? 'आपका उत्तर: ' : 'Your reply: '}
                </span>
                {rev.reply}
              </div>
            ) : (
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={drafts[rev.id] || ''}
                  onChange={(e) => setDrafts((p) => ({ ...p, [rev.id]: e.target.value }))}
                  placeholder={
                    language === 'hi'
                      ? 'सार्वजनिक धन्यवाद या उत्तर लिखें...'
                      : 'Write a public thank-you or response...'
                  }
                  className="flex-1 px-3.5 py-2 text-xs border border-[#D0D5DD] rounded-lg outline-none focus:border-[#1A2250]"
                />
                <button
                  type="button"
                  onClick={() => handleReply(rev.id)}
                  className="px-4 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] rounded-lg whitespace-nowrap"
                >
                  {t('common.reply')}
                </button>
              </div>
            )}
          </div>
        ))}
        {proReviews.length === 0 && (
          <p className="text-sm text-[#64748B] bg-white border border-[#E4E7EC] rounded-2xl p-8 text-center">
            {language === 'hi'
              ? 'पूर्ण बुकिंग और प्रोजेक्ट के बाद ग्राहक समीक्षाएं यहाँ दिखेंगी।'
              : 'Client reviews will appear here after completed bookings and projects.'}
          </p>
        )}
      </div>
    </div>
  );
}
