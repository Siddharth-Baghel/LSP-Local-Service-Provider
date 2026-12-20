import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { CATEGORIES } from '../../data/categories';
import { useLanguage } from '../../context/LanguageContext';

export function PublicFooter() {
  const { t, localizeCategory } = useLanguage();

  return (
    <footer className="bg-[#0F1533] text-slate-300 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/">
              <BrandLogo inverted showTagline />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t('footer.blurb')}
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                <span>{t('footer.serving')}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                <span>hello@lsp.in</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-white tracking-wide">{t('footer.categories')}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/explore?category=${cat.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {localizeCategory(cat.id, 'name')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-white tracking-wide">{t('footer.platform')}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/explore" className="hover:text-white transition-colors">{t('nav.explorePros')}</Link></li>
              <li><Link to="/categories" className="hover:text-white transition-colors">{t('categoriesPage.title')}</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">{t('nav.howItWorks')}</Link></li>
              <li><Link to="/register?role=professional" className="hover:text-white transition-colors">{t('footer.becomePro')}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-white tracking-wide">{t('footer.workspaces')}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/login" className="hover:text-white transition-colors">{t('footer.signIn')}</Link></li>
              <li><Link to="/register?role=customer" className="hover:text-white transition-colors">{t('footer.custReg')}</Link></li>
              <li><Link to="/register?role=professional" className="hover:text-white transition-colors">{t('footer.proReg')}</Link></li>
              <li><Link to="/forgot-password" className="hover:text-white transition-colors">{t('footer.resetPass')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
          <p>{t('brand.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
