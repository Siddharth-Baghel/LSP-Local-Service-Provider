import { Wallet, CheckCircle2, Clock } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { PRO_ANALYTICS_SERIES } from '../../data/initialState';
import { StatCard } from '../../components/dashboard/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function ProEarningsPage() {
  const { ledger } = useMarketplace();
  const { t, language } = useLanguage();

  const settledTotal = ledger
    .filter((r) => r.status === 'Settled')
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const pendingTotal = ledger
    .filter((r) => r.status === 'Pending')
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const monthlyTotal = PRO_ANALYTICS_SERIES[PRO_ANALYTICS_SERIES.length - 1]?.earnings || 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label={t('pro.totalSettled')}
          value={formatCurrency(settledTotal)}
          icon={CheckCircle2}
          helper={language === 'hi' ? 'रिकॉर्ड किए गए डेमो भुगतान' : 'Demo payouts recorded'}
        />
        <StatCard
          label={t('pro.pendingClearance')}
          value={formatCurrency(pendingTotal)}
          icon={Clock}
          helper={language === 'hi' ? 'सक्रिय प्रोजेक्ट अग्रिम' : 'Active project advances'}
        />
        <StatCard label={t('pro.currentMonthRev')} value={formatCurrency(monthlyTotal)} icon={Wallet} trend="+16% vs Nov" />
      </div>

      {/* Revenue chart */}
      <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[#0F172A]">{t('pro.monthlyEarnings')}</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            {language === 'hi'
              ? 'पिछले 6 महीनों का डेमो राजस्व रुझान'
              : 'Demo revenue trend across the last 6 months'}
          </p>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PRO_ANALYTICS_SERIES} margin={{ top: 6, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip
                formatter={(val) => [formatCurrency(val), language === 'hi' ? 'आय' : 'Earnings']}
                contentStyle={{ borderRadius: '10px', border: '1px solid #E4E7EC', fontSize: '12px' }}
              />
              <Bar dataKey="earnings" fill="#1A2250" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payout Ledger Table */}
      <div className="bg-white border border-[#E4E7EC] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E4E7EC]">
          <h2 className="text-sm font-semibold text-[#0F172A]">{t('pro.ledgerTitle')}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E7EC] bg-[#F8F9FB] text-xs font-semibold text-[#64748B]">
                <th className="py-3 px-6">{language === 'hi' ? 'संदर्भ' : 'Reference'}</th>
                <th className="py-3 px-6">{language === 'hi' ? 'तिथि' : 'Date'}</th>
                <th className="py-3 px-6">{language === 'hi' ? 'ग्राहक' : 'Client'}</th>
                <th className="py-3 px-6">{language === 'hi' ? 'सेवा' : 'Service'}</th>
                <th className="py-3 px-6 text-right">{language === 'hi' ? 'राशि' : 'Amount'}</th>
                <th className="py-3 px-6 text-right">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {ledger.map((row) => (
                <tr key={row.id} className="hover:bg-[#F8F9FB] transition-colors">
                  <td className="py-3.5 px-6 font-mono text-xs text-[#475569] whitespace-nowrap">{row.id}</td>
                  <td className="py-3.5 px-6 text-xs text-[#64748B] whitespace-nowrap">{formatDate(row.date)}</td>
                  <td className="py-3.5 px-6 font-medium text-[#0F172A] whitespace-nowrap">{row.client}</td>
                  <td className="py-3.5 px-6 text-[#475569]">{row.service}</td>
                  <td className="py-3.5 px-6 text-right font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                    {formatCurrency(row.amount)}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
