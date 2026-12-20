import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Bookmark, Inbox, CalendarCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { CATEGORIES } from '../../data/categories';
import { AREA_NAMES } from '../../data/locations';
import { formatDate, formatRelativeTime } from '../../utils/formatters';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { CategoryIcon } from '../../components/common/CategoryIcon';
import { StatusBadge } from '../../components/common/StatusBadge';
import { StatCard } from '../../components/dashboard/StatCard';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function CustomerDashboard() {
  const { currentUser } = useAuth();
  const {
    professionals,
    savedIds,
    recentIds,
    enquiries,
    bookings,
    selectedLocation,
    setSelectedLocation,
    getProfessionalById,
  } = useMarketplace();
  const { t, localizeCategory, language } = useLanguage();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [activePro, setActivePro] = useState(null);
  const [modalMode, setModalMode] = useState(null);

  const myEnquiries = enquiries.filter((e) => e.customerId === currentUser?.id);
  const myBookings = bookings.filter((b) => b.customerId === currentUser?.id);
  const upcomingBookings = myBookings.filter((b) => !['Cancelled', 'Rejected', 'Completed'].includes(b.status));

  const recommended = professionals
    .filter((p) =>
      selectedLocation.area === 'All Bhopal' ? p.featured : p.area === selectedLocation.area || p.featured
    )
    .slice(0, 3);

  const recentlyViewed = recentIds.map((id) => getProfessionalById(id)).filter(Boolean).slice(0, 3);
  const savedPros = savedIds.map((id) => getProfessionalById(id)).filter(Boolean).slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedLocation.area !== 'All Bhopal') params.set('area', selectedLocation.area);
    navigate(`/explore?${params.toString()}`);
  };

  const handleContact = (pro) => {
    setActivePro(pro);
    setModalMode(pro.engagementType === 'booking' ? 'booking' : 'enquiry');
  };

  return (
    <div className="space-y-8">
      {/* Welcome & quick search */}
      <section className="p-6 sm:p-8 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              {t('customer.welcome', { name: currentUser?.name?.split(' ')[0] || 'there' })}
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              {t('customer.welcomeSub', {
                area: selectedLocation.area === 'All Bhopal' ? 'Bhopal' : selectedLocation.area,
              })}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#F8F9FB] border border-[#E4E7EC] px-3 py-2 rounded-xl self-start">
            <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
            <select
              value={selectedLocation.area}
              onChange={(e) => setSelectedLocation({ city: 'Bhopal', area: e.target.value })}
              aria-label="Change Bhopal locality"
              className="text-xs font-semibold text-[#0F172A] bg-transparent outline-none"
            >
              <option value="All Bhopal">{t('common.allBhopal')}</option>
              {AREA_NAMES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
          <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-[#F8F9FB] border border-[#D0D5DD] rounded-xl">
            <Search className="w-4 h-4 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('customer.searchPlaceholder')}
              className="w-full text-sm bg-transparent text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors whitespace-nowrap"
          >
            {t('customer.searchBtn')}
          </button>
        </form>

        {/* Compact category quick links */}
        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/explore?category=${cat.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] bg-[#F8F9FB] hover:bg-[#F1F3FA] hover:text-[#1A2250] border border-[#E4E7EC] rounded-lg transition-colors whitespace-nowrap"
            >
              <CategoryIcon name={cat.icon} className="w-3.5 h-3.5" style={{ color: cat.accent }} />
              <span>{localizeCategory(cat).shortName}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label={t('customer.upcomingCount')} value={upcomingBookings.length} icon={CalendarCheck} helper={t('customer.upcomingHelper')} />
        <StatCard label={t('customer.enquiriesCount')} value={myEnquiries.length} icon={Inbox} helper={t('customer.enquiriesHelper')} />
        <StatCard label={t('customer.savedCount')} value={savedIds.length} icon={Bookmark} helper={t('customer.savedHelper')} />
      </div>

      {/* Upcoming Appointments & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0F172A]">{t('customer.upcomingTitle')}</h2>
            <Link to="/customer/bookings" className="text-xs font-semibold text-[#1A2250] hover:underline">
              {t('common.viewAll')} →
            </Link>
          </div>
          {upcomingBookings.length > 0 ? (
            <div className="divide-y divide-[#F1F5F9]">
              {upcomingBookings.slice(0, 3).map((b) => {
                const pro = getProfessionalById(b.professionalId);
                return (
                  <div key={b.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{b.serviceName}</p>
                      <p className="text-xs text-[#64748B] truncate mt-0.5">
                        {pro?.name || 'Professional'} · {formatDate(b.date)} · {b.timeSlot}
                      </p>
                    </div>
                    <StatusBadge status={b.status} />
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-[#64748B] py-4">{t('customer.noUpcoming')}</p>
          )}
        </section>

        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0F172A]">{t('customer.recentEnqTitle')}</h2>
            <Link to="/customer/enquiries" className="text-xs font-semibold text-[#1A2250] hover:underline">
              {t('common.viewAll')} →
            </Link>
          </div>
          {myEnquiries.length > 0 ? (
            <div className="divide-y divide-[#F1F5F9]">
              {myEnquiries.slice(0, 3).map((enq) => {
                const pro = getProfessionalById(enq.professionalId);
                return (
                  <div key={enq.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{enq.projectTitle}</p>
                      <p className="text-xs text-[#64748B] truncate mt-0.5">
                        {pro?.name || 'Professional'} · {formatRelativeTime(enq.createdAt)}
                      </p>
                    </div>
                    <StatusBadge status={enq.status} />
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-[#64748B] py-4">{t('customer.noEnquiries')}</p>
          )}
        </section>
      </div>

      {/* Recommended */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#0F172A]">{t('customer.recommended')}</h2>
          <Link to="/explore" className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A2250] hover:underline">
            {t('common.viewAll')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommended.map((pro) => (
            <ProfessionalCard key={pro.id} professional={pro} onContact={handleContact} />
          ))}
        </div>
      </section>

      {/* Recently Viewed & Saved */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">{t('customer.recentlyViewed')}</h2>
          <div className="divide-y divide-[#F1F5F9]">
            {recentlyViewed.map((pro) => (
              <Link
                key={pro.id}
                to={`/professionals/${pro.id}`}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0 hover:text-[#1A2250] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] truncate">{pro.name}</p>
                  <p className="text-xs text-[#64748B] truncate">{pro.title} · {pro.area}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0F172A]">{t('customer.savedTitle')}</h2>
            <Link to="/customer/saved" className="text-xs font-semibold text-[#1A2250] hover:underline">
              {t('customer.manage')}
            </Link>
          </div>
          {savedPros.length > 0 ? (
            <div className="divide-y divide-[#F1F5F9]">
              {savedPros.map((pro) => (
                <Link
                  key={pro.id}
                  to={`/professionals/${pro.id}`}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0 hover:text-[#1A2250] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">{pro.name}</p>
                    <p className="text-xs text-[#64748B] truncate">{pro.title} · {pro.area}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#64748B] py-4">
              {language === 'hi'
                ? 'यहाँ तुलना करने के लिए विशेषज्ञों को बुकमार्क करें।'
                : 'Bookmark professionals while exploring to compare them here.'}
            </p>
          )}
        </section>
      </div>

      <EnquiryModal open={modalMode === 'enquiry' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
      <BookingModal open={modalMode === 'booking' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
    </div>
  );
}
