import { Outlet, Link } from 'react-router-dom';
import { CustomerNavbar } from '../components/navigation/CustomerNavbar';
import { useLanguage } from '../context/LanguageContext';

export function CustomerLayout() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB]">
      <CustomerNavbar />
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-[#E4E7EC] bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
          <span>{t('footer.customerWorkspace')}</span>
          <div className="flex items-center gap-4">
            <Link to="/explore" className="hover:text-[#0F172A]">{t('common.explore')}</Link>
            <Link to="/how-it-works" className="hover:text-[#0F172A]">{t('nav.howItWorks')}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
