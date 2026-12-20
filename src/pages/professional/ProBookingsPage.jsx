import { useState } from 'react';
import { CalendarCheck, Calendar, Clock, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function ProBookingsPage() {
  const { currentUser } = useAuth();
  const { bookings, updateBookingStatus } = useMarketplace();
  const { t, localizeStatus, language } = useLanguage();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const myBookings = bookings.filter((b) => b.professionalId === proId);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? myBookings : myBookings.filter((b) => b.status === filter);

  const handleStatus = (id, status) => {
    updateBookingStatus(id, status);
    showToast(
      language === 'hi'
        ? `बुकिंग ${id} की स्थिति '${localizeStatus(status)}' हो गई।`
        : `Booking ${id} updated to ${status}.`,
      'success'
    );
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex flex-wrap gap-1 p-1 bg-[#F2F4F7] rounded-lg">
        {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Rejected', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filter === tab ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            {tab === 'All' ? t('common.all') : localizeStatus(tab)}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((b) => (
            <div key={b.id} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#64748B] mb-1 tabular-nums">
                    <span className="font-mono">{b.id}</span>
                    <span>·</span>
                    <span className="font-semibold text-[#0F172A]">{formatCurrency(b.servicePrice)}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#0F172A]">{b.serviceName}</h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {language === 'hi' ? 'ग्राहक:' : 'Client:'}{' '}
                    <strong className="font-semibold text-[#0F172A]">{b.customerName}</strong> ({b.customerPhone || b.customerEmail})
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#94A3B8]" />{formatDate(b.date)}</span>
                <span className="inline-flex items-center gap-1.5 tabular-nums"><Clock className="w-3.5 h-3.5 text-[#94A3B8]" />{b.timeSlot}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />{b.location}</span>
              </div>

              {b.requirement && <p className="text-sm text-[#64748B]">{b.requirement}</p>}

              <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center gap-2">
                {b.status === 'Pending' && (
                  <>
                    <button type="button" onClick={() => handleStatus(b.id, 'Accepted')} className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1A2250] rounded-lg">
                      {t('pro.acceptBooking')}
                    </button>
                    <button type="button" onClick={() => handleStatus(b.id, 'Rejected')} className="px-3.5 py-1.5 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] rounded-lg">
                      {t('pro.rejectBooking')}
                    </button>
                  </>
                )}
                {b.status === 'Accepted' && (
                  <button type="button" onClick={() => handleStatus(b.id, 'In Progress')} className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#5B4B8A] rounded-lg">
                    {t('pro.startService')}
                  </button>
                )}
                {['Accepted', 'In Progress'].includes(b.status) && (
                  <button type="button" onClick={() => handleStatus(b.id, 'Completed')} className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F766E] rounded-lg">
                    {t('pro.markCompleted')}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CalendarCheck}
          title={t('customer.bkgEmptyTitle')}
          description={
            language === 'hi'
              ? 'ग्राहकों द्वारा बुक की गई सेवाएं यहाँ दिखेंगी।'
              : 'Service appointments scheduled by customers will appear here.'
          }
        />
      )}
    </div>
  );
}
