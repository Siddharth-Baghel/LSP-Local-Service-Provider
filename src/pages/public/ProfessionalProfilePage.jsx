import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BadgeCheck,
  Bookmark,
  MapPin,
  Clock,
  Award,
  Briefcase,
  ArrowLeft,
  Calendar,
  MessageSquare,
  Star,
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { getCategoryName } from '../../data/categories';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ProAvatar } from '../../components/common/ProAvatar';
import { RatingStars } from '../../components/common/RatingStars';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';
import { Modal } from '../../components/common/Modal';
import { FormField, inputClassName } from '../../components/common/FormField';

export function ProfessionalProfilePage() {
  const { id } = useParams();
  const {
    professionals,
    getProfessionalById,
    getReviewsForPro,
    savedIds,
    toggleSaveProfessional,
    markRecentlyViewed,
    incrementProfileView,
    addReview,
  } = useMarketplace();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const professional = getProfessionalById(id);
  const proReviews = professional ? getReviewsForPro(professional.id) : [];
  const isSaved = professional ? savedIds.includes(professional.id) : false;

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [modalPro, setModalPro] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [portfolioItem, setPortfolioItem] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (id) {
      markRecentlyViewed(id);
      incrementProfileView(id);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id, markRecentlyViewed, incrementProfileView]);

  if (!professional) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#0F172A]">Professional not found</h1>
        <p className="text-sm text-[#64748B]">
          This profile may have been removed or the link may be incorrect.
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const similarPros = professionals
    .filter((p) => p.category === professional.category && p.id !== professional.id)
    .slice(0, 3);

  const handleToggleSave = () => {
    const added = toggleSaveProfessional(professional.id);
    showToast(added ? 'Saved to your professionals.' : 'Removed from saved.', added ? 'success' : 'info');
  };

  const handleBookService = (service) => {
    setModalPro(professional);
    setSelectedService(service);
    setBookingOpen(true);
  };

  const handleEnquireService = (service) => {
    setModalPro(professional);
    setSelectedService(service);
    setEnquiryOpen(true);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) return;
    addReview({
      professionalId: professional.id,
      authorName: currentUser?.name || 'Local Customer',
      authorRole: currentUser?.area ? `Resident · ${currentUser.area}` : 'Bhopal Customer',
      rating: reviewForm.rating,
      comment: reviewForm.comment.trim(),
    });
    setReviewForm({ rating: 5, comment: '' });
    setShowReviewForm(false);
    showToast('Thank you! Your review has been published.', 'success');
  };

  return (
    <div className="pb-20">
      {/* Breadcrumb */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Explore Professionals
        </Link>
      </div>

      {/* Hero header card */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E4E7EC] rounded-2xl overflow-hidden">
          {/* Cover Banner */}
          <div className={`h-36 sm:h-48 w-full bg-gradient-to-r ${professional.coverTone} relative`}>
            {professional.coverImage && (
              <img
                src={professional.coverImage}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Profile Identity Row */}
          <div className="px-6 sm:px-8 pb-7">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-12 sm:-mt-14 relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-end gap-5">
                <ProAvatar
                  name={professional.name}
                  src={professional.avatar}
                  tone={professional.avatarTone}
                  size="xl"
                  className="w-24 h-24 sm:w-28 sm:h-28 ring-4 ring-white shadow-card"
                />
                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                      {professional.name}
                    </h1>
                    {professional.verified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] bg-[#F0FDFA] px-2.5 py-0.5 rounded-md border border-[#99F6E4]">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#475569] mt-0.5">
                    {professional.title} · {getCategoryName(professional.category)}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-xs text-[#64748B] tabular-nums">
                    <RatingStars rating={professional.rating} count={professional.reviewCount} size="md" />
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                      {professional.area}, {professional.city} ({professional.distanceKm.toFixed(1)} km)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{professional.experience} years experience</span>
                  </div>
                </div>
              </div>

              {/* Save action */}
              <button
                type="button"
                onClick={handleToggleSave}
                className={`self-start md:self-end inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  isSaved
                    ? 'bg-[#F3F4FA] text-[#1A2250] border-[#1A2250]'
                    : 'bg-white text-[#334155] border-[#D0D5DD] hover:border-[#1A2250]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#1A2250]' : ''}`} />
                {isSaved ? 'Saved' : 'Save Professional'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* About */}
          <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
            <h2 className="text-lg font-semibold text-[#0F172A]">About</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{professional.bio}</p>

            {/* Skills */}
            {professional.skills?.length > 0 && (
              <div className="pt-3 border-t border-[#F1F5F9]">
                <h3 className="text-xs font-semibold text-[#475569] mb-2.5">
                  Skills & Expertise
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {professional.skills.join('  ·  ')}
                </p>
              </div>
            )}

            {/* Certifications */}
            {professional.certifications?.length > 0 && (
              <div className="pt-3 border-t border-[#F1F5F9]">
                <h3 className="text-xs font-semibold text-[#475569] mb-2">
                  Credentials & Certifications
                </h3>
                <ul className="space-y-1.5">
                  {professional.certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2 text-sm text-[#334155]">
                      <Award className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Services Offered */}
          <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#0F172A]">Services & Pricing</h2>
              <span className="text-xs text-[#64748B]">All prices in INR (₹)</span>
            </div>

            <div className="divide-y divide-[#F1F5F9]">
              {(professional.services || []).map((srv) => (
                <div
                  key={srv.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#0F172A]">{srv.name}</h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {srv.description}
                    </p>
                    {srv.duration && (
                      <p className="text-xs text-[#475569] mt-1.5">
                        Typical timeline: {srv.duration}
                      </p>
                    )}
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <p className="text-base font-bold text-[#0F172A] tabular-nums">
                      {formatCurrency(srv.price)}
                      <span className="text-xs font-normal text-[#64748B]">/{srv.unit}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        professional.engagementType === 'booking'
                          ? handleBookService(srv)
                          : handleEnquireService(srv)
                      }
                      className="px-3.5 py-1.5 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-lg transition-colors whitespace-nowrap"
                    >
                      {professional.engagementType === 'booking' ? 'Book Service' : 'Enquire'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Portfolio Gallery */}
          {professional.portfolio?.length > 0 && (
            <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
              <h2 className="text-lg font-semibold text-[#0F172A]">Portfolio & Work Samples</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {professional.portfolio.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPortfolioItem(item)}
                    className="group text-left rounded-xl overflow-hidden border border-[#E4E7EC] hover:border-[#1A2250] transition-colors bg-[#F8F9FB]"
                  >
                    <div
                      className="h-36 w-full relative overflow-hidden flex items-end p-3"
                      style={{ backgroundColor: item.accent || '#1A2250' }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <span className="text-[11px] font-medium text-white/80 relative z-10">
                          {item.type} · {item.year}
                        </span>
                      )}
                    </div>
                    <div className="p-3 bg-white">
                      <p className="text-xs font-semibold text-[#0F172A] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">{item.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Reviews */}
          <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#0F172A]">Customer Reviews</h2>
                <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                  {professional.rating > 0 ? professional.rating.toFixed(1) : 'New'} average across {professional.reviewCount} reviews
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-3.5 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-lg transition-colors"
              >
                {showReviewForm ? 'Cancel Review' : 'Write a Review'}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="p-4 bg-[#F8F9FB] border border-[#E4E7EC] rounded-xl space-y-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#334155]">Your Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm((p) => ({ ...p, rating: star }))}
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= reviewForm.rating
                            ? 'fill-[#D97706] text-[#D97706]'
                            : 'text-[#CBD5E1]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <FormField label="Feedback" required htmlFor="rev-comment">
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                    placeholder="Share how your experience went..."
                    className={inputClassName(false)}
                  />
                </FormField>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1A2250] rounded-lg"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-[#F1F5F9]">
              {proReviews.map((rev) => (
                <div key={rev.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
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
                  {rev.reply && (
                    <div className="mt-2 p-3 bg-[#F8F9FB] rounded-lg text-xs text-[#334155]">
                      <span className="font-semibold text-[#1A2250]">Reply from {professional.name.split(' ')[0]}: </span>
                      {rev.reply}
                    </div>
                  )}
                </div>
              ))}
              {proReviews.length === 0 && (
                <p className="text-sm text-[#64748B] py-4">
                  No written reviews yet. Be the first to share feedback after working together.
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Right Sticky Action Card */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl shadow-card space-y-5">
            <div>
              <p className="text-xs text-[#64748B]">Starting from</p>
              <p className="text-3xl font-bold text-[#0F172A] tabular-nums mt-0.5">
                {formatCurrency(professional.startingPrice)}
                <span className="text-sm font-normal text-[#64748B]">/{professional.priceUnit}</span>
              </p>
              <p className={`text-xs font-medium mt-2 ${professional.available ? 'text-[#0F766E]' : 'text-[#64748B]'}`}>
                {professional.availabilityLabel}
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setModalPro(professional);
                  setSelectedService(null);
                  setEnquiryOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Send Enquiry
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalPro(professional);
                  setSelectedService(null);
                  setBookingOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-xl transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>

            <div className="pt-4 border-t border-[#F1F5F9] space-y-3 text-xs text-[#475569]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                  <Clock className="w-3.5 h-3.5" /> Typical response
                </span>
                <span className="font-medium text-[#0F172A]">{professional.responseTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                  <Briefcase className="w-3.5 h-3.5" /> Completed work
                </span>
                <span className="font-medium text-[#0F172A] tabular-nums">
                  {professional.completedJobs} jobs
                </span>
              </div>
            </div>
          </div>

          {/* Working Hours & Service Areas */}
          <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5 text-xs">
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-2">Working Hours</h3>
              <p className="text-[#475569]">
                {professional.workingHours?.days?.join(', ') || 'Mon – Sat'}
              </p>
              <p className="text-[#0F172A] font-medium mt-1 tabular-nums">
                {professional.workingHours?.start || '09:00'} – {professional.workingHours?.end || '19:00'}
              </p>
            </div>

            <div className="pt-4 border-t border-[#F1F5F9]">
              <h3 className="font-semibold text-[#0F172A] mb-2">Service Areas</h3>
              <p className="text-[#475569] leading-relaxed">
                {(professional.serviceAreas || [professional.area]).join(' · ')}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Professionals */}
      {similarPros.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <h2 className="text-xl font-bold text-[#0F172A] mb-5">
            Similar {getCategoryName(professional.category)} Professionals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {similarPros.map((pro) => (
              <ProfessionalCard
                key={pro.id}
                professional={pro}
                onContact={(p) => {
                  setModalPro(p);
                  setSelectedService(null);
                  if (p.engagementType === 'booking') setBookingOpen(true);
                  else setEnquiryOpen(true);
                }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modals */}
      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        professional={modalPro || professional}
        initialService={selectedService?.name}
      />
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        professional={modalPro || professional}
        initialService={selectedService}
      />
      <Modal
        open={Boolean(portfolioItem)}
        onClose={() => setPortfolioItem(null)}
        title={portfolioItem?.title || 'Work Sample'}
        subtitle={portfolioItem ? `${portfolioItem.type} · ${portfolioItem.year}` : ''}
      >
        {portfolioItem && (
          <div className="space-y-4">
            <div
              className="h-56 w-full rounded-xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: portfolioItem.accent || '#1A2250' }}
            >
              {portfolioItem.image ? (
                <img
                  src={portfolioItem.image}
                  alt={portfolioItem.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white/85 text-sm font-medium px-6 text-center">
                  {portfolioItem.title} — {portfolioItem.type}
                </span>
              )}
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">{portfolioItem.caption}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
