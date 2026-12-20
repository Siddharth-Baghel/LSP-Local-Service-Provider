import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, role, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const navItems = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.explorePros'), to: '/explore' },
    { label: t('nav.categories'), to: '/categories' },
    { label: t('nav.howItWorks'), to: '/how-it-works' },
    { label: t('nav.becomePro'), to: '/register?role=professional' },
  ];

  const dashboardHref = role === 'professional' ? '/professional/dashboard' : '/customer/dashboard';

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-4 text-[13px] font-medium text-[#475569]">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive && !item.to.includes('?')
                    ? 'text-[#1A2250] border-[#1A2250]'
                    : 'border-transparent hover:text-[#0F172A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions + Language Switcher */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardHref}
                className="px-3.5 py-2 text-[13px] font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {t('common.dashboard')}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-2 text-[13px] font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F2F4F7] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {t('common.logout')}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-2 text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F2F4F7] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {t('common.login')}
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-[13px] font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {t('common.signUp')}
              </Link>
            </>
          )}
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-1 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 -mr-2 text-[#334155] hover:bg-[#F2F4F7] rounded-lg transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E7EC] bg-white px-4 py-4 space-y-1 animate-fade-in">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F2F4F7] hover:text-[#0F172A] rounded-lg"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E4E7EC] flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-lg"
                >
                  {t('nav.openDashboard')}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-sm font-medium text-[#475569] bg-[#F2F4F7] rounded-lg"
                >
                  {t('common.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F2F4F7] rounded-lg"
                >
                  {t('common.login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-lg"
                >
                  {t('common.signUp')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
