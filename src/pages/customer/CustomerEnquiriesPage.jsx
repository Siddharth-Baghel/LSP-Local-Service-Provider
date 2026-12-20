import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Inbox } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export function CustomerEnquiriesPage() {
  const { currentUser } = useAuth();
  const { enquiries, getProfessionalById, updateEnquiryStatus } = useMarketplace();
  const { t, localizeStatus, language } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const myEnquiries = enquiries.filter((e) => e.customerId === currentUser?.id);
  const filtered = filter === 'All' ? myEnquiries : myEnquiries.filter((e) => e.status === filter);

  const handleCancel = (id) => {
    updateEnquiryStatus(id, 'Cancelled');
    showToast(
      language === 'hi' ? `पूछताछ ${id} रद्द कर दी गई।` : `Enquiry ${id} cancelled.`,
      'info'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('customer.enquiriesPageTitle')}</h1>
          <p className="text-sm text-[#64748B] mt-1">{t('customer.enquiriesPageSub')}</p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 bg-[#F2F4F7] rounded-lg self-start">
          {['All', 'Pending', 'Accepted', 'In Progress', 'Completed'].map((tab) => (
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
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((enq) => {
            const pro = getProfessionalById(enq.professionalId);
            return (
              <div key={enq.id} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-1">
                      <span className="font-mono">{enq.id}</span>
                      <span>·</span>
                      <span>{formatDate(enq.createdAt)}</span>
                      <span>·</span>
                      <span className="tabular-nums">{enq.budgetRange}</span>
                    </div>
                    <h2 className="text-base font-semibold text-[#0F172A]">{enq.projectTitle}</h2>
                    <p className="text-xs text-[#475569] mt-0.5">
                      <Link to={`/professionals/${enq.professionalId}`} className="font-semibold text-[#1A2250] hover:underline">
                        {pro?.name || 'Professional'}
                      </Link>{' '}
                      ({enq.serviceName})
                    </p>
                  </div>
                  <StatusBadge status={enq.status} />
                </div>

                <p className="text-sm text-[#475569] leading-relaxed">{enq.description}</p>

                {enq.response && (
                  <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-xs text-[#115E59]">
                    <span className="font-semibold">{t('customer.proResponse')} </span>
                    {enq.response}
                  </div>
                )}

                {enq.status === 'Pending' && (
                  <div className="pt-2 border-t border-[#F1F5F9] flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCancel(enq.id)}
                      className="px-3.5 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg transition-colors"
                    >
                      {t('customer.cancelEnquiry')}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={Inbox}
          title={t('customer.enqEmptyTitle')}
          description={t('customer.enqEmptyDesc')}
          actionLabel={t('nav.explorePros')}
          onAction={() => navigate('/explore')}
        />
      )}
    </div>
  );
}
