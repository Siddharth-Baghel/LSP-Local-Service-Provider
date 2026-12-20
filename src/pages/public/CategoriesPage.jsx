import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { CategoryIcon } from '../../components/common/CategoryIcon';

export function CategoriesPage() {
  const { professionals } = useMarketplace();
  const { t, localizeCategory } = useLanguage();

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
          {t('categoriesPage.title')}
        </h1>
        <p className="text-base text-[#64748B] mt-2 leading-relaxed">
          {t('categoriesPage.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((cat) => {
          const catPros = professionals.filter((p) => p.category === cat.id);
          const localizedCat = localizeCategory(cat);
          return (
            <div
              key={cat.id}
              className="p-6 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cat.accentBg, color: cat.accent }}
                  >
                    <CategoryIcon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-[#64748B] tabular-nums">
                    {catPros.length} {catPros.length === 1 ? t('explore.professional') : t('explore.professionals')}
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-[#0F172A] mb-2">{localizedCat.name}</h2>
                <p className="text-sm text-[#64748B] leading-relaxed mb-5">
                  {localizedCat.description}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {cat.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      to={`/explore?category=${cat.id}&sub=${encodeURIComponent(sub)}`}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8F9FB] hover:bg-[#F1F3FA] text-xs font-medium text-[#334155] hover:text-[#1A2250] transition-colors"
                    >
                      <span className="truncate">{sub}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {t('categoriesPage.typicalFlow')}{' '}
                  <strong className="font-medium text-[#334155]">
                    {cat.defaultEngagement === 'booking'
                      ? t('categoriesPage.bookingFlow')
                      : t('categoriesPage.enquiryFlow')}
                  </strong>
                </span>
                <Link
                  to={`/explore?category=${cat.id}`}
                  className="text-xs font-semibold text-[#1A2250] hover:underline"
                >
                  {t('categoriesPage.exploreCat', { name: localizedCat.shortName })}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
