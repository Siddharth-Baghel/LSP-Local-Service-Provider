import { Link } from 'react-router-dom';
import {
  Eye,
  Inbox,
  Clock,
  CalendarCheck,
  Award,
  Star,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { PRO_ANALYTICS_SERIES } from '../../data/initialState';
import { StatCard } from '../../components/dashboard/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatRelativeTime } from '../../utils/formatters';

export function ProDashboard() {
  const { currentUser } = useAuth();
  const { getProfessionalById, enquiries, bookings } = useMarketplace();
  const { t, language } = useLanguage();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);

  const proEnquiries = enquiries.filter((e) => e.professionalId === proId);
  const proBookings = bookings.filter((b) => b.professionalId === proId);

  const pendingCount =
    proEnquiries.filter((e) => e.status === 'Pending').length +
    proBookings.filter((b) => b.status === 'Pending').length;
  const acceptedBookings = proBookings.filter((b) => b.status === 'Accepted' || b.status === 'In Progress').length;

  const recentActivity = [
    ...proEnquiries.map((e) => ({
      id: e.id,
      type: 'Enquiry',
      title: e.projectTitle,
      actor: e.customerName,
      status: e.status,
      time: e.createdAt,
      to: '/professional/enquiries',
    })),
    ...proBookings.map((b) => ({
      id: b.id,
      type: 'Booking',
      title: b.serviceName,
      actor: b.customerName,
      status: b.status,
      time: b.createdAt,
      to: '/professional/bookings',
    })),
  ]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6);

  return (
    <div className="space-y-7">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            {t('pro.goodDay', { name: (pro?.name || currentUser?.name || 'Professional').split(' ')[0] })}
          </h2>
          <p className="text-sm text-[#64748B] mt-1">
            {t('pro.dashSub')}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/professional/services"
            className="px-3.5 py-2 text-xs font-semibold text-[#1A2250] bg-white border border-[#D0D5DD] hover:border-[#1A2250] rounded-lg transition-colors whitespace-nowrap"
          >
            {t('pro.manageServices')}
          </Link>
          <Link
            to="/professional/profile"
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors whitespace-nowrap"
          >
            {t('pro.editProfile')}
          </Link>
        </div>
      </div>

      {/* 6 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard label={t('pro.views')} value={(pro?.profileViews || 0).toLocaleString('en-IN')} icon={Eye} trend={t('pro.viewsTrend')} />
        <StatCard label={t('pro.totalEnq')} value={proEnquiries.length} icon={Inbox} helper={t('pro.totalEnqHelper')} />
        <StatCard label={t('pro.pendingReq')} value={pendingCount} icon={Clock} helper={t('pro.pendingReqHelper')} />
        <StatCard label={t('pro.acceptedBkg')} value={acceptedBookings} icon={CalendarCheck} helper={t('pro.acceptedBkgHelper')} />
        <StatCard label={t('pro.completedProj')} value={pro?.completedJobs || 0} icon={Award} helper={t('pro.completedProjHelper')} />
        <StatCard
          label={t('pro.avgRating')}
          value={pro?.rating > 0 ? pro.rating.toFixed(1) : 'New'}
          icon={Star}
          helper={`${pro?.reviewCount || 0} ${language === 'hi' ? 'ग्राहक समीक्षाएं' : 'client reviews'}`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 bg-white border border-[#E4E7EC] rounded-2xl">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#0F172A]">{t('pro.profileViewsChart')}</h3>
            <p className="text-xs text-[#64748B] mt-0.5">{t('pro.profileViewsSub')}</p>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PRO_ANALYTICS_SERIES} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="lspViewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1A2250" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#1A2250" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #E4E7EC',
                    fontSize: '12px',
                    boxShadow: '0 8px 20px -6px rgba(15,23,42,0.12)',
                  }}
                />
                <Area type="monotone" dataKey="views" stroke="#1A2250" strokeWidth={2.2} fill="url(#lspViewsGrad)" name={t('pro.views')} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 bg-white border border-[#E4E7EC] rounded-2xl">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#0F172A]">{t('pro.monthlyEnqChart')}</h3>
            <p className="text-xs text-[#64748B] mt-0.5">{t('pro.monthlyEnqSub')}</p>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRO_ANALYTICS_SERIES} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #E4E7EC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="enquiries" fill="#0F766E" radius={[6, 6, 0, 0]} name={t('nav.enquiries')} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#0F172A]">{t('pro.recentActivities')}</h3>
          <Link to="/professional/enquiries" className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A2250] hover:underline">
            {t('pro.allEnquiries')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[#F1F5F9]">
          {recentActivity.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F8F9FB] -mx-2 px-2 rounded-lg transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A] truncate">{item.title}</p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {language === 'hi'
                    ? item.type === 'Enquiry'
                      ? 'पूछताछ'
                      : 'बुकिंग'
                    : item.type}{' '}
                  · {item.actor} · {formatRelativeTime(item.time)}
                </p>
              </div>
              <StatusBadge status={item.status} />
            </Link>
          ))}
          {recentActivity.length === 0 && (
            <p className="text-sm text-[#64748B] py-4">{t('pro.noActivity')}</p>
          )}
        </div>
      </section>
    </div>
  );
}
