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
import { CategoryCard } from '../../components/cards/CategoryCard';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function HomePage() {
  const { professionals, selectedLocation, setSelectedLocation } = useMarketplace();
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
    { num: '01', title: 'Discover professionals', desc: 'Search by skill, category, or Bhopal locality to see nearby independent experts.' },
    { num: '02', title: 'Compare profiles', desc: 'Review verified experience, service pricing in INR, portfolios, and honest ratings.' },
    { num: '03', title: 'Connect or request', desc: 'Send a custom project enquiry or book an appointment slot directly in minutes.' },
    { num: '04', title: 'Get work completed', desc: 'Track status updates cleanly from acceptance through completion and share feedback.' },
  ];

  const proSteps = [
    { num: '01', title: 'Create your profile', desc: 'List your title, experience, Bhopal service areas, bio, and credentials.' },
    { num: '02', title: 'Showcase your skills', desc: 'Add services with transparent pricing, portfolio samples, and working hours.' },
    { num: '03', title: 'Receive enquiries', desc: 'Review incoming project briefs and appointment requests from one workspace.' },
    { num: '04', title: 'Grow your business', desc: 'Deliver great work, earn client reviews, and monitor enquiries and earnings.' },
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
                Bhopal, Madhya Pradesh · {professionals.length} Local Professionals
              </p>

              <h1 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold tracking-tight text-[#0F172A] leading-[1.08] text-balance mb-5">
                Discover the Right Professionals, Right Around You.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-8">
                Connect with talented local professionals for everyday services, creative projects and expert assistance.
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
                    <option value="All Bhopal">All Bhopal</option>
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
                    placeholder="Designer, electrician, tutor, developer..."
                    className="w-full text-sm text-[#0F172A] placeholder:text-[#94A3B8] bg-transparent outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {/* Popular suggestions */}
              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-[#64748B]">
                <span className="font-medium text-[#475569]">Popular:</span>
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
                    Real neighborhood talent across 6 major categories.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded metrics row below hero split */}
          <div className="mt-10 pt-8 border-t border-[#E4E7EC] grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">{professionals.length}+</p>
              <p className="text-xs text-[#64748B] mt-0.5">Verified & listed professionals</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">6</p>
              <p className="text-xs text-[#64748B] mt-0.5">Service categories, 25+ skills</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">7</p>
              <p className="text-xs text-[#64748B] mt-0.5">Bhopal localities covered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0F172A]">2 modes</p>
              <p className="text-xs text-[#64748B] mt-0.5">Project enquiries & direct bookings</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
              Explore by Category
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              From creative studios to everyday home technicians and private tutors.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A2250] hover:text-[#252E68] whitespace-nowrap"
          >
            View all categories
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
              Featured Professionals in Bhopal
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              Trusted specialists with strong reviews, clear starting rates, and active availability.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A2250] hover:text-[#252E68] whitespace-nowrap"
          >
            Browse all {professionals.length} pros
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
                How Skillora Works
              </h2>
              <p className="text-sm text-[#64748B] mt-1.5">
                Clear workflows whether you are hiring local talent or offering your expertise.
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
                For Customers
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
                For Professionals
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

      {/* WHY SKILLORA — Asymmetric Bento */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-8">
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
            Why Choose Skillora
          </h2>
          <p className="text-sm text-[#64748B] mt-1.5">
            Designed around real local relationships rather than generic bidding feeds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 p-7 bg-[#1A2250] text-white rounded-2xl flex flex-col justify-between min-h-[200px]">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-5">
              <MessageSquare className="w-5 h-5 text-[#14B8A6]" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Two Engagement Modes Built for Real Work
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Send detailed project enquiries for custom creative, tech, or event engagements—or book fixed-time service appointments for electricians, tutors, and wellness sessions.
              </p>
            </div>
          </div>

          <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                Transparent Credentials
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                See verified marks, years of experience, service localities, and clear INR starting rates upfront.
              </p>
            </div>
          </div>

          <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F5F3FA] text-[#5B4B8A] flex items-center justify-center mb-5">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">
                Hyperlocal Filtering
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Filter quickly across MP Nagar, Arera Colony, Shahpura, Kolar Road, BHEL, and New Market.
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
                  Dedicated Customer & Professional Workspaces
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-lg">
                  Customers track saved pros, enquiries, and appointments; professionals manage services, working hours, requests, reviews, and earnings cleanly.
                </p>
              </div>
              <Link
                to="/how-it-works"
                className="text-sm font-semibold text-[#1A2250] hover:underline whitespace-nowrap shrink-0"
              >
                Learn more →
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
              Top-Rated Local Talent
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              Highest client satisfaction scores across Bhopal.
            </p>
          </div>
          <Link
            to="/explore?sort=rating"
            className="text-sm font-semibold text-[#1A2250] hover:underline whitespace-nowrap"
          >
            Sort all by rating →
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
          What Bhopal Says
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
            <p className="text-xs font-semibold text-[#14B8A6] mb-3">For Independent Professionals</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-balance">
              Turn local reputation into steady enquiries.
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              Showcase your portfolio, set transparent INR rates, configure working hours, and manage customer bookings from a focused professional studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/register?role=professional"
              className="px-6 py-3 text-sm font-semibold bg-white text-[#1A2250] hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap"
            >
              Create Pro Profile
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-xl transition-colors whitespace-nowrap"
            >
              Try Demo Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#64748B] mt-1.5">
            Quick answers about discovering talent and using Skillora.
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
