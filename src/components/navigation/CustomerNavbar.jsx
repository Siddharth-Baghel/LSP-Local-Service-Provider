import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, MapPin } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { ProAvatar } from '../common/ProAvatar';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';

export function CustomerNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { selectedLocation } = useMarketplace();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Dashboard', to: '/customer/dashboard' },
    { label: 'Explore', to: '/explore' },
    { label: 'Saved', to: '/customer/saved' },
    { label: 'Enquiries', to: '/customer/enquiries' },
    { label: 'Bookings', to: '/customer/bookings' },
    { label: 'Settings', to: '/customer/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/customer/dashboard" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#F3F4FA] text-[#1A2250] font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8F9FB]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#1A2250] px-2.5 py-1.5 rounded-lg bg-[#F8F9FB] border border-[#E4E7EC] whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{selectedLocation.area === 'All Bhopal' ? 'Bhopal' : selectedLocation.area}</span>
          </Link>
          <div className="flex items-center gap-2.5 pl-2 border-l border-[#E4E7EC]">
            <ProAvatar name={currentUser?.name || 'Customer'} size="xs" tone="bg-[#0F766E] text-white" />
            <span className="text-xs font-semibold text-[#0F172A] max-w-[110px] truncate">
              {currentUser?.name?.split(' ')[0] || 'Customer'}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 text-[#64748B] hover:text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg transition-colors"
              title="Log out"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 -mr-2 text-[#334155] hover:bg-[#F2F4F7] rounded-lg"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E7EC] bg-white px-4 py-3 space-y-1 animate-fade-in">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-[#F3F4FA] text-[#1A2250] font-semibold' : 'text-[#334155]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full text-left px-3 py-2.5 mt-2 border-t border-[#E4E7EC] text-sm font-medium text-[#991B1B]"
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
