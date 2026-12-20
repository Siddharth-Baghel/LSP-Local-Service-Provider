import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryIcon } from '../common/CategoryIcon';
import { useLanguage } from '../../context/LanguageContext';

export function CategoryCard({ category, count = 0 }) {
  const { t, localizeCategory } = useLanguage();
  return (
    <Link
      to={`/explore?category=${category.id}`}
      className="group flex flex-col justify-between p-6 bg-white border border-[#E4E7EC] rounded-2xl transition-all duration-200 hover:border-[#CBD2E1] hover:shadow-card-hover hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: category.accentBg, color: category.accent }}
          >
            <CategoryIcon name={category.icon} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#64748B] tabular-nums">
            {count} {count === 1 ? t('common.pro') : t('common.pros')}
          </span>
        </div>

        <h3 className="text-base font-semibold text-[#0F172A] mb-2 group-hover:text-[#1A2250] transition-colors">
          {localizeCategory(category.id, 'name')}
        </h3>
        <p className="text-sm text-[#64748B] leading-relaxed mb-4">
          {localizeCategory(category.id, 'description')}
        </p>
      </div>

      <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3 text-xs">
        <span className="text-[#475569] truncate">
          {category.subcategories.slice(0, 3).join(' · ')}
        </span>
        <ArrowRight
          className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1A2250] group-hover:translate-x-0.5 transition-all shrink-0"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
