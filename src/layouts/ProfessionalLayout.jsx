import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { ProSidebar } from '../components/navigation/ProSidebar';
import { ProAvatar } from '../components/common/ProAvatar';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { useAuth } from '../context/AuthContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { useLanguage } from '../context/LanguageContext';

export function ProfessionalLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser } = useAuth();
  const { getProfessionalById } = useMarketplace();
  const { t } = useLanguage();
  const location = useLocation();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);
  const pageTitle = t(`routes.${location.pathname}`) !== `routes.${location.pathname}`
    ? t(`routes.${location.pathname}`)
    : t('nav.studio');

  return (
    <div className="min-h-screen flex bg-[#F8F9FB]">
      <ProSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E4E7EC] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#334155] hover:bg-[#F2F4F7] rounded-lg"
              aria-label="Open navigation sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] text-[#64748B] leading-none mb-1 hidden sm:block">
                {t('nav.proWorkspace')}
              </p>
              <h1 className="text-[15px] sm:text-base font-semibold text-[#0F172A] truncate leading-tight">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <LanguageSwitcher />
            <div className="text-right hidden sm:block pl-2 border-l border-[#E4E7EC]">
              <p className="text-xs font-semibold text-[#0F172A] leading-tight">
                {pro?.name || currentUser?.name || 'Professional'}
              </p>
              <p className="text-[11px] text-[#64748B] leading-tight">
                {pro?.title || currentUser?.title || 'Service Provider'}
              </p>
            </div>
            <ProAvatar
              name={pro?.name || currentUser?.name || 'Pro'}
              src={pro?.avatar}
              tone={pro?.avatarTone}
              size="sm"
              className="w-9 h-9"
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1200px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
