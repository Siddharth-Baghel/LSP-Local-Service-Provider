import { Link, Outlet } from 'react-router-dom';
import { BrandLogo } from '../components/common/BrandLogo';
import { CheckCircle2 } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left architectural brand panel */}
      <div className="hidden lg:flex lg:col-span-5 bg-[#12183B] text-white p-10 xl:p-14 flex-col justify-between relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 22%, #14B8A6 0%, transparent 45%), radial-gradient(circle at 82% 78%, #5B4B8A 0%, transparent 42%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Link to="/">
            <BrandLogo inverted showTagline />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 my-12">
          <h2 className="text-3xl font-bold tracking-tight leading-tight text-balance">
            Built for trusted work across your neighborhood.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
            Discover independent creatives, engineers, educators, personal coaches, skilled tradespeople, and event professionals—all in one place.
          </p>
          <ul className="space-y-3 text-sm text-slate-200 pt-2">
            {[
              'Direct enquiries and fixed-slot service bookings',
              'Transparent INR pricing and verified credentials',
              'Separate customer and professional workspaces',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          Bhopal Launch · MP Nagar, Arera Colony, Shahpura & beyond
        </p>
      </div>

      {/* Right form viewport */}
      <div className="lg:col-span-7 flex flex-col min-h-screen bg-[#F8F9FB]">
        <div className="p-5 lg:hidden flex items-center justify-between bg-white border-b border-[#E4E7EC]">
          <Link to="/">
            <BrandLogo />
          </Link>
          <Link to="/explore" className="text-xs font-medium text-[#1A2250]">
            Explore
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12">
          <div className="w-full max-w-md animate-fade-in">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
