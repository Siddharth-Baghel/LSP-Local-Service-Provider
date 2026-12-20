import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  SlidersHorizontal,
  LayoutGrid,
  Map,
  X,
  RotateCcw,
} from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../../data/categories';
import { AREA_NAMES } from '../../data/locations';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useDebounce } from '../../hooks/useDebounce';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { BhopalMapPanel } from '../../components/cards/BhopalMapPanel';
import { EmptyState } from '../../components/common/EmptyState';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function ExplorePage() {
  const { professionals, setSelectedLocation } = useMarketplace();
  const { t, localizeCategory } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [subcategory, setSubcategory] = useState(searchParams.get('sub') || 'all');
  const [area, setArea] = useState(searchParams.get('area') || 'All Bhopal');
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 50000);
  const [minExp, setMinExp] = useState(0);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const [activePro, setActivePro] = useState(null);
  const [modalMode, setModalMode] = useState(null);

  const debouncedQuery = useDebounce(query, 150);
  const activeCatObj = category !== 'all' ? getCategoryById(category) : null;

  const filteredPros = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const list = professionals.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (subcategory !== 'all' && p.subcategory !== subcategory) return false;
      if (area !== 'All Bhopal' && p.area !== area && !p.serviceAreas?.includes(area)) {
        return false;
      }
      if (minRating > 0 && p.rating < minRating) return false;
      if (p.startingPrice > maxPrice) return false;
      if (minExp > 0 && p.experience < minExp) return false;
      if (availableOnly && !p.available) return false;
      if (q) {
        const haystack = [
          p.name,
          p.title,
          p.subcategory,
          p.category,
          p.area,
          p.shortBio,
          ...(p.skills || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'price_asc':
        sorted.sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'distance':
        sorted.sort((a, b) => a.distanceKm - b.distanceKm);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
    }
    return sorted;
  }, [professionals, debouncedQuery, category, subcategory, area, minRating, maxPrice, minExp, availableOnly, sortBy]);

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    setSubcategory('all');
    const nextParams = new URLSearchParams(searchParams);
    if (nextCat === 'all') nextParams.delete('category');
    else nextParams.set('category', nextCat);
    setSearchParams(nextParams, { replace: true });
  };

  const handleAreaChange = (nextArea) => {
    setArea(nextArea);
    setSelectedLocation({ city: 'Bhopal', area: nextArea });
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setSubcategory('all');
    setArea('All Bhopal');
    setMinRating(0);
    setMaxPrice(50000);
    setMinExp(0);
    setAvailableOnly(false);
    setSortBy('relevance');
    setSearchParams({}, { replace: true });
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    (subcategory !== 'all' ? 1 : 0) +
    (area !== 'All Bhopal' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (maxPrice < 50000 ? 1 : 0) +
    (minExp > 0 ? 1 : 0) +
    (availableOnly ? 1 : 0);

  const handleContact = (pro) => {
    setActivePro(pro);
    setModalMode(pro.engagementType === 'booking' ? 'booking' : 'enquiry');
  };

  const filterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#0F172A]">{t('explore.filters')}</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1A2250] hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            {t('common.reset')}
          </button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#475569]">{t('explore.category')}</label>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              category === 'all'
                ? 'bg-[#1A2250] text-white'
                : 'text-[#475569] hover:bg-[#F2F4F7]'
            }`}
          >
            {t('explore.allCategories')}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === cat.id
                  ? 'bg-[#1A2250] text-white'
                  : 'text-[#475569] hover:bg-[#F2F4F7]'
              }`}
            >
              {localizeCategory(cat).name}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory */}
      {activeCatObj && (
        <div className="space-y-2">
          <label htmlFor="flt-sub" className="text-xs font-semibold text-[#475569]">
            {t('explore.specialty')}
          </label>
          <select
            id="flt-sub"
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-[#D0D5DD] rounded-lg text-[#0F172A]"
          >
            <option value="all">
              {t('common.all')} · {localizeCategory(activeCatObj).shortName}
            </option>
            {activeCatObj.subcategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Bhopal Area */}
      <div className="space-y-2">
        <label htmlFor="flt-area" className="text-xs font-semibold text-[#475569]">
          {t('explore.locality')}
        </label>
        <select
          id="flt-area"
          value={area}
          onChange={(e) => handleAreaChange(e.target.value)}
          className="w-full px-3 py-2 text-xs bg-white border border-[#D0D5DD] rounded-lg text-[#0F172A]"
        >
          <option value="All Bhopal">{t('common.allBhopal')}</option>
          {AREA_NAMES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* Min Rating */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#475569]">{t('explore.minRating')}</label>
        <div className="grid grid-cols-4 gap-1.5">
          {[0, 4.0, 4.5, 4.8].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setMinRating(val)}
              className={`py-1.5 text-xs font-medium rounded-md border tabular-nums transition-colors ${
                minRating === val
                  ? 'bg-[#1A2250] text-white border-[#1A2250]'
                  : 'bg-white text-[#475569] border-[#D0D5DD] hover:border-[#1A2250]'
              }`}
            >
              {val === 0 ? t('explore.any') : `${val}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Max Starting Price */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="flt-price" className="font-semibold text-[#475569]">
            {t('explore.maxPrice')}
          </label>
          <span className="font-medium text-[#0F172A] tabular-nums">
            ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          id="flt-price"
          type="range"
          min={500}
          max={50000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#1A2250]"
        />
      </div>

      {/* Experience */}
      <div className="space-y-2">
        <label htmlFor="flt-exp" className="text-xs font-semibold text-[#475569]">
          {t('explore.experience')}
        </label>
        <select
          id="flt-exp"
          value={minExp}
          onChange={(e) => setMinExp(Number(e.target.value))}
          className="w-full px-3 py-2 text-xs bg-white border border-[#D0D5DD] rounded-lg text-[#0F172A]"
        >
          <option value={0}>{t('explore.anyExp')}</option>
          <option value={3}>3+ yrs</option>
          <option value={5}>5+ yrs</option>
          <option value={8}>8+ yrs</option>
          <option value={10}>10+ yrs</option>
        </select>
      </div>

      {/* Availability toggle */}
      <label className="flex items-center gap-2.5 text-xs font-medium text-[#334155] cursor-pointer select-none pt-1">
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
          className="w-4 h-4 rounded border-[#D0D5DD] accent-[#1A2250]"
        />
        <span>{t('explore.availableOnly')}</span>
      </label>
    </div>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      {/* Page heading + Search Bar */}
      <div className="mb-8 space-y-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            {t('explore.title')}
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            {t('explore.subtitle')}
          </p>
        </div>

        <div className="bg-white border border-[#E4E7EC] rounded-2xl p-3 flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-2.5 px-3 py-2 flex-1 bg-[#F8F9FB] rounded-xl border border-[#E4E7EC]">
            <Search className="w-4 h-4 text-[#94A3B8] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('explore.searchPlaceholder')}
              className="w-full text-sm bg-transparent text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[#94A3B8] hover:text-[#0F172A]"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 px-3 py-2 md:w-52 bg-[#F8F9FB] rounded-xl border border-[#E4E7EC]">
            <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
            <select
              value={area}
              onChange={(e) => handleAreaChange(e.target.value)}
              aria-label="Filter by locality"
              className="w-full text-sm bg-transparent text-[#0F172A] outline-none"
            >
              <option value="All Bhopal">{t('common.allBhopal')}</option>
              {AREA_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowFiltersMobile(true)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F2F4F7] rounded-xl"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {t('explore.filters')}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
        </div>
      </div>

      {/* Main layout: Sidebar filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <aside className="hidden lg:block lg:col-span-3 p-5 bg-white border border-[#E4E7EC] rounded-2xl sticky top-24">
          {filterPanelContent}
        </aside>

        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#475569] tabular-nums">
              {t('explore.showing')}{' '}
              <span className="font-semibold text-[#0F172A]">{filteredPros.length}</span>{' '}
              {filteredPros.length === 1 ? t('explore.professional') : t('explore.professionals')}
              {area !== 'All Bhopal' ? ` · ${area}` : ' · Bhopal'}
            </p>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="sort-by" className="text-[#64748B] hidden sm:inline">
                  {t('explore.sort')}
                </label>
                <select
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 text-xs font-medium bg-white border border-[#D0D5DD] rounded-lg text-[#0F172A]"
                >
                  <option value="relevance">{t('explore.sortRelevance')}</option>
                  <option value="rating">{t('explore.sortRating')}</option>
                  <option value="price_asc">{t('explore.sortPriceAsc')}</option>
                  <option value="price_desc">{t('explore.sortPriceDesc')}</option>
                  <option value="distance">{t('explore.sortDistance')}</option>
                </select>
              </div>

              <div className="inline-flex p-1 bg-[#F2F4F7] rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B]'
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('explore.listView')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    viewMode === 'map' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B]'
                  }`}
                  aria-label="Map view"
                >
                  <Map className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('explore.mapView')}</span>
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'map' && (
            <BhopalMapPanel
              professionals={filteredPros}
              selectedArea={area}
              onSelectArea={handleAreaChange}
            />
          )}

          {filteredPros.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPros.map((pro) => (
                <ProfessionalCard
                  key={pro.id}
                  professional={pro}
                  onContact={handleContact}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title={t('explore.emptyTitle')}
              description={t('explore.emptyDesc')}
              actionLabel={t('explore.clearAll')}
              onAction={clearFilters}
            />
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#0F172A]/45"
            onClick={() => setShowFiltersMobile(false)}
          />
          <div className="relative z-10 w-[300px] max-w-[90vw] bg-white h-full overflow-y-auto p-5 flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E4E7EC]">
              <span className="text-sm font-semibold text-[#0F172A]">{t('explore.filterResults')}</span>
              <button
                type="button"
                onClick={() => setShowFiltersMobile(false)}
                className="p-1.5 text-[#64748B] rounded-lg"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">{filterPanelContent}</div>
            <button
              type="button"
              onClick={() => setShowFiltersMobile(false)}
              className="mt-6 w-full py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-xl"
            >
              {t('explore.showResults', { count: filteredPros.length })}
            </button>
          </div>
        </div>
      )}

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
