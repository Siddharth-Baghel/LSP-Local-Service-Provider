import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  Briefcase,
  Inbox,
  CalendarCheck,
  Clock,
  Star,
  Wallet,
  Settings,
  LogOut,
  ExternalLink,
  X,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';

export function ProSidebar({ mobileOpen, onCloseMobile }) {
  const { currentUser, logout } = useAuth();
  const { enquiries, bookings } = useMarketplace();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pendingEnq = enquiries.filter((e) => e.professionalId === proId && e.status === 'Pending').length;
  const pendingBkg = bookings.filter((b) => b.professionalId === proId && b.status === 'Pending').length;

  const menuItems = [
    { label: t('common.dashboard'), to: '/professional/dashboard', icon: LayoutDashboard },
    { label: t('nav.myProfile'), to: '/professional/profile', icon: UserCircle },
    { label: t('nav.myServices'), to: '/professional/services', icon: Briefcase },
    { label: t('nav.enquiries'), to: '/professional/enquiries', icon: Inbox, badge: pendingEnq },
    { label: t('nav.bookings'), to: '/professional/bookings', icon: CalendarCheck, badge: pendingBkg },
    { label: t('nav.availability'), to: '/professional/availability', icon: Clock },
    { label: t('nav.reviews'), to: '/professional/reviews', icon: Star },
    { label: t('nav.earnings'), to: '/professional/earnings', icon: Wallet },
    { label: t('common.settings'), to: '/professional/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E4E7EC]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#E4E7EC] shrink-0">
        <Link to="/professional/dashboard" onClick={onCloseMobile}>
          <BrandLogo />
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 text-[#64748B] hover:bg-[#F2F4F7] rounded-lg"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="px-3 pb-2 text-[11px] font-semibold text-[#94A3B8] tracking-wide">
          {t('nav.studio')}
        </p>
        {menuItems.map(({ label, to, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#1A2250] text-white'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F2F4F7]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </span>
                {badge > 0 && (
                  <span
                    className={`text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#FFFBEB] text-[#92400E]'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E4E7EC] space-y-1 shrink-0">
        <Link
          to={`/professionals/${proId}`}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#475569] hover:bg-[#F2F4F7] hover:text-[#0F172A] transition-colors"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>{t('nav.viewPublicProfile')}</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>{t('common.logout')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[248px] shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#0F172A]/45" onClick={onCloseMobile} aria-hidden="true" />
          <aside className="relative z-10 w-[268px] max-w-[85vw] h-full animate-fade-in">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
