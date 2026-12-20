import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarCheck, MapPin, Clock, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function CustomerBookingsPage() {
  const { currentUser } = useAuth();
  const { bookings, getProfessionalById, updateBookingStatus } = useMarketplace();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const myBookings = bookings.filter((b) => b.customerId === currentUser?.id);
  const filtered = filter === 'All' ? myBookings : myBookings.filter((b) => b.status === filter);

  const handleCancel = (id) => {
    updateBookingStatus(id, 'Cancelled');
    showToast(`Booking ${id} cancelled.`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">My Service Bookings</h1>
          <p className="text-sm text-[#64748B] mt-1">Manage scheduled visits and track completion status.</p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 bg-[#F2F4F7] rounded-lg self-start">
          {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filter === tab ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((b) => {
            const pro = getProfessionalById(b.professionalId);
            return (
              <div key={b.id} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B] mb-1 tabular-nums">
                      <span className="font-mono">{b.id}</span>
                      <span>·</span>
                      <span className="font-semibold text-[#0F172A]">{formatCurrency(b.servicePrice)}</span>
                    </div>
                    <h2 className="text-base font-semibold text-[#0F172A]">{b.serviceName}</h2>
                    <p className="text-xs text-[#475569] mt-0.5">
                      With{' '}
                      <Link to={`/professionals/${b.professionalId}`} className="font-semibold text-[#1A2250] hover:underline">
                        {pro?.name || 'Professional'}
                      </Link>
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#94A3B8]" />{formatDate(b.date)}</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums"><Clock className="w-3.5 h-3.5 text-[#94A3B8]" />{b.timeSlot}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />{b.location}</span>
                </div>

                {b.requirement && (
                  <p className="text-sm text-[#64748B] leading-relaxed">{b.requirement}</p>
                )}

                {['Pending', 'Accepted'].includes(b.status) && (
                  <div className="pt-2 border-t border-[#F1F5F9] flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCancel(b.id)}
                      className="px-3.5 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg transition-colors"
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={CalendarCheck}
          title="No bookings in this view"
          description="Book an electrician, tutor, AC technician, or wellness instructor anytime."
          actionLabel="Browse Services"
          onAction={() => navigate('/explore')}
        />
      )}
    </div>
  );
}
