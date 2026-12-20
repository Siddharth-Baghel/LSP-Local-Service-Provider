import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Clock,
  SlidersHorizontal,
  MessageSquare,
} from 'lucide-react';
import { CATEGORIES, POPULAR_SEARCHES } from '../../data/categories';
import { AREA_NAMES } from '../../data/locations';
import { HERO_IMAGE } from '../../data/professionals';
import { FAQS, TESTIMONIALS } from '../../data/initialState';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { CategoryCard } from '../../components/cards/CategoryCard';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function HomePage() {
  const { professionals, selectedLocation, setSelectedLocation } = useMarketplace();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [area, setArea] = useState(selectedLocation.area || 'All Bhopal');
  const [howTab, setHowTab] = useState('customer');
  const [openFaq, setOpenFaq] = useState(0);
  const [activePro, setActivePro] = useState(null);
  const [modalMode, setModalMode] = useState(null); // 'enquiry' | 'booking'

  const featuredPros = professionals.filter((p) => p.featured).slice(0, 6);
  const topRatedPros = [...professionals].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, 3);

  const countByCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = professionals.filter((p) => p.category === cat.id).length;
    return acc;
  }, {});

  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedLocation({ city: 'Bhopal', area });
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (area && area !== 'All Bhopal') params.set('area', area);
    navigate(`/explore?${params.toString()}`);
  };

  const handleSuggestion = (term) => {
    const params = new URLSearchParams({ q: term });
    if (area && area !== 'All Bhopal') params.set('area', area);
    navigate(`/explore?${params.toString()}`);
  };

  const handleContact = (pro) => {
    setActivePro(pro);
    setModalMode(pro.engagementType === 'booking' ? 'booking' : 'enquiry');
  };

  const customerSteps = [
    { num: '01', title: t('home.custStep1Title'), desc: t('home.custStep1Desc') },
    { num: '02', title: t('home.custStep2Title'), desc: t('home.custStep2Desc') },
    { num: '03', title: t('home.custStep3Title'), desc: t('home.custStep3Desc') },
    { num: '04', title: t('home.custStep4Title'), desc: t('home.custStep4Desc') },
  ];

  const proSteps = [
    { num: '01', title: t('home.proStep1Title'), desc: t('home.proStep1Desc') },
    { num: '02', title: t('home.proStep2Title'), desc: t('home.proStep2Desc') },
    { num: '03', title: t('home.proStep3Title'), desc: t('home.proStep3Desc') },
    { num: '04', title: t('home.proStep4Title'), desc: t('home.proStep4Desc') },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* HERO SECTION */}
      <section className="bg-white border-b border-[#E4E7EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0F766E] mb-4 tracking-wide">
                {t('home.regionNote', { count: professionals.length })}
              </p>

              <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold tracking-tight text-[#0F172A] leading-[1.08] text-balance mb-5">
                {t('home.heroTitle')}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-8">
                {t('home.heroDesc')}
              </p>

              {/* Search bar */}
              <form
                onSubmit={handleSearch}
                className="bg-white border border-[#D0D5DD] rounded-2xl p-2 shadow-card flex flex-col sm:flex-row gap-2 max-w-2xl"
              >
                <div className="flex items-center gap-2.5 px-3 py-2 sm:w-[190px] sm:border-r border-[#E4E7EC] shrink-0">
                  <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    aria-label="Select Bhopal locality"
                    className="w-full text-sm font-medium text-[#0F172A] bg-transparent outline-none cursor-pointer"
                  >
                    <option value="All Bhopal">{t('common.allBhopal')}</option>
                    {AREA_NAMES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2.5 px-3 py-2 flex-1 min-w-0">
                  <Search className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('home.searchPlaceholder')}
                    className="w-full text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-transparent outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  {t('common.search')}
                </button>
              </form>

              {/* Popular suggestions */}
              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-[#64748B]">
                <span className="font-medium text-[#475569]">{t('home.popular')}</span>
                {POPULAR_SEARCHES.slice(0, 5).map((term, idx) => (
                  <span key={term} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSuggestion(term)}
                      className="text-[#475569] hover:text-[#1A2250] underline-offset-4 hover:underline transition-colors"
                    >
                      {term}
                    </button>
                    {idx < 4 && <span aria-hidden="true" className="text-[#CBD5E1]">·</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Right editorial hero photograph */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#E8ECF2] border border-[#E4E7EC]">
                <img
                  src={HERO_IMAGE}
                  alt="Local professionals including a designer, photographer, and architect collaborating in a sunlit studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-medium text-slate-200">
                    Creative · Technical · Education · Skilled · Events
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    {t('home.heroMediaCaption')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded metrics row below hero split */}
          <div className="mt-10 pt-8 border-t border-[#E4E7EC] grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">{professionals.length}+</p>
              <p className="text-xs text-[#64748B] mt-0.5">{t('home.statPros')}</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">6</p>
              <p className="text-xs text-[#64748B] mt-0.5">{t('home.statCats')}</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">7</p>
              <p className="text-xs text-[#64748B] mt-0.5">{t('home.statAreas')}</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">{t('home.statModesVal')}</p>
              <p className="text-xs text-[#64748B] mt-0.5">{t('home.statModes')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
              {t('home.exploreByCat')}
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              {t('home.exploreByCatDesc')}
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A2250] hover:text-[#252E68] whitespace-nowrap"
          >
            {t('home.viewAllCats')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} count={countByCategory[cat.id] || 0} />
          ))}
        </div>
      </section>

      {/* FEATURED PROFESSIONALS */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
              {t('home.featuredTitle')}
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              {t('home.featuredDesc')}
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A2250] hover:text-[#252E68] whitespace-nowrap"
          >
            {t('home.browseAll', { count: professionals.length })}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredPros.map((pro) => (
            <ProfessionalCard
              key={pro.id}
              professional={pro}
              variant="featured"
              onContact={handleContact}
            />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white border-y border-[#E4E7EC] py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
                {t('home.howTitle')}
              </h2>
              <p className="text-sm text-[#64748B] mt-1.5">
                {t('home.howDesc')}
              </p>
            </div>

            <div className="inline-flex p-1 bg-[#F2F4F7] rounded-lg self-start">
              <button
                type="button"
                onClick={() => setHowTab('customer')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  howTab === 'customer'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {t('home.forCustomers')}
              </button>
              <button
                type="button"
                onClick={() => setHowTab('professional')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  howTab === 'professional'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {t('home.forPros')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(howTab === 'customer' ? customerSteps : proSteps).map((step) => (
              <div
                key={step.num}
                className="p-6 bg-[#F8F9FB] border border-[#E4E7EC] rounded-2xl"
              >
                <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-semibold text-[#0F172A] mt-3 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LSP — Asymmetric Bento */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-8">
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
            {t('home.whyTitle')}
          </h2>
          <p className="text-sm text-[#64748B] mt-1.5">
            {t('home.whyDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 p-7 bg-[#1A2250] text-white rounded-2xl flex flex-col justify-between min-h-[200px]">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-5">
              <MessageSquare className="w-5 h-5 text-[#14B8A6]" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                {t('home.why1Title')}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                {t('home.why1Desc')}
              </p>
            </div>
          </div>

          <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                {t('home.why2Title')}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {t('home.why2Desc')}
              </p>
            </div>
          </div>

          <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F5F3FA] text-[#5B4B8A] flex items-center justify-center mb-5">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                {t('home.why3Title')}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {t('home.why3Desc')}
              </p>
            </div>
          </div>

          <div className="md:col-span-2 p-7 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F3F4FA] text-[#1A2250] flex items-center justify-center mb-5">
              <Clock className="w-5 h-5" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                  {t('home.why4Title')}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-lg">
                  {t('home.why4Desc')}
                </p>
              </div>
              <Link
                to="/how-it-works"
                className="text-sm font-semibold text-[#1A2250] hover:underline whitespace-nowrap shrink-0"
              >
                {t('home.learnMore')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TOP-RATED SPOTLIGHT */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
              {t('home.topRatedTitle')}
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              {t('home.topRatedDesc')}
            </p>
          </div>
          <Link
            to="/explore?sort=rating"
            className="text-sm font-semibold text-[#1A2250] hover:underline whitespace-nowrap"
          >
            {t('home.sortByRating')}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {topRatedPros.map((pro) => (
            <ProfessionalCard
              key={pro.id}
              professional={pro}
              variant="explore"
              onContact={handleContact}
            />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A] mb-8">
          {t('home.testimonialsTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="p-6 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between gap-5"
            >
              <blockquote className="text-sm text-[#334155] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#F1F5F9]">
                <p className="text-sm font-semibold text-[#0F172A]">{item.author}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* BECOME A PRO CTA */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#0F1533] text-white rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#14B8A6] mb-3">{t('home.ctaKicker')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-balance">
              {t('home.ctaTitle')}
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              {t('home.ctaDesc')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/register?role=professional"
              className="px-6 py-3 text-sm font-semibold bg-white text-[#1A2250] hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap"
            >
              {t('home.createProProfile')}
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-xl transition-colors whitespace-nowrap"
            >
              {t('home.tryDemoDash')}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
            {t('home.faqTitle')}
          </h2>
          <p className="text-sm text-[#64748B] mt-1.5">
            {t('home.faqDesc')}
          </p>
        </div>

        <div className="bg-white border border-[#E4E7EC] rounded-2xl divide-y divide-[#E4E7EC] overflow-hidden">
          {FAQS.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? -1 : idx)}
                  aria-expanded={expanded}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8F9FB] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#0F172A]">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Inline contact modals */}
      <EnquiryModal
        open={modalMode === 'enquiry' && Boolean(activePro)}
        onClose={() => setModalMode(null)}
        professional={activePro}
      />
      <BookingModal
        open={modalMode === 'booking' && Boolean(activePro)}
        onClose={() => setModalMode(null)}
        professional={activePro}
      />
    </div>
  );
}
