import { useState } from 'react';
import { Inbox, Mail, Phone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export function ProEnquiriesPage() {
  const { currentUser } = useAuth();
  const { enquiries, updateEnquiryStatus } = useMarketplace();
  const { t, localizeStatus, language } = useLanguage();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const myEnquiries = enquiries.filter((e) => e.professionalId === proId);

  const [filter, setFilter] = useState('All');
  const [replyDrafts, setReplyDrafts] = useState({});

  const filtered = filter === 'All' ? myEnquiries : myEnquiries.filter((e) => e.status === filter);

  const handleAction = (enq, nextStatus) => {
    const draft = replyDrafts[enq.id];
    updateEnquiryStatus(enq.id, nextStatus, draft !== undefined && draft.trim() ? draft.trim() : enq.response);
    showToast(
      language === 'hi'
        ? `पूछताछ ${enq.id} की स्थिति '${localizeStatus(nextStatus)}' हो गई।`
        : `Enquiry ${enq.id} marked as ${nextStatus}.`,
      'success'
    );
  };

  const handleSendReply = (enq) => {
    const text = (replyDrafts[enq.id] || '').trim();
    if (!text) return;
    updateEnquiryStatus(enq.id, enq.status === 'Pending' ? 'Accepted' : enq.status, text);
    setReplyDrafts((prev) => ({ ...prev, [enq.id]: '' }));
    showToast(
      language === 'hi'
        ? `${enq.customerName} को उत्तर भेज दिया गया।`
        : `Response sent to ${enq.customerName}.`,
      'success'
    );
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex flex-wrap gap-1 p-1 bg-[#F2F4F7] rounded-lg">
        {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Rejected'].map((tab) => (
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
          {filtered.map((enq) => (
            <div key={enq.id} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-1">
                    <span className="font-mono">{enq.id}</span>
                    <span>·</span>
                    <span>{formatDate(enq.createdAt)}</span>
                    <span>·</span>
                    <span className="font-medium text-[#0F172A] tabular-nums">{enq.budgetRange}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#0F172A]">{enq.projectTitle}</h3>
                  <p className="text-xs text-[#475569] mt-0.5">{enq.serviceName}</p>
                </div>
                <StatusBadge status={enq.status} />
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">{enq.description}</p>
              {enq.requirements && (
                <p className="text-xs text-[#64748B]">
                  <strong className="text-[#334155]">{language === 'hi' ? 'नोट्स:' : 'Notes:'}</strong> {enq.requirements}
                </p>
              )}

              {/* Customer contact */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569] py-3 border-y border-[#F1F5F9]">
                <span className="font-semibold text-[#0F172A]">{enq.customerName}</span>
                <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-[#94A3B8]" />{enq.customerEmail}</span>
                {enq.customerPhone && (
                  <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-[#94A3B8]" />{enq.customerPhone}</span>
                )}
              </div>

              {enq.response && (
                <div className="p-3 bg-[#F8F9FB] rounded-lg text-xs text-[#334155]">
                  <span className="font-semibold text-[#1A2250]">
                    {language === 'hi' ? 'आपका उत्तर: ' : 'Your response: '}
                  </span>
                  {enq.response}
                </div>
              )}

              {/* Reply box & actions */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={replyDrafts[enq.id] ?? ''}
                    onChange={(e) => setReplyDrafts((p) => ({ ...p, [enq.id]: e.target.value }))}
                    placeholder={t('pro.replyPlaceholder')}
                    className="flex-1 px-3.5 py-2 text-xs bg-white border border-[#D0D5DD] rounded-lg outline-none focus:border-[#1A2250]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSendReply(enq)}
                    className="px-4 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] hover:bg-[#E8EAF6] rounded-lg whitespace-nowrap"
                  >
                    {t('pro.sendReply')}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {enq.status === 'Pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAction(enq, 'Accepted')}
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg"
                      >
                        {t('pro.acceptEnquiry')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(enq, 'Rejected')}
                        className="px-3.5 py-1.5 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-lg"
                      >
                        {t('common.decline')}
                      </button>
                    </>
                  )}
                  {enq.status === 'Accepted' && (
                    <button
                      type="button"
                      onClick={() => handleAction(enq, 'In Progress')}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#5B4B8A] rounded-lg"
                    >
                      {t('pro.markInProgress')}
                    </button>
                  )}
                  {['Accepted', 'In Progress'].includes(enq.status) && (
                    <button
                      type="button"
                      onClick={() => handleAction(enq, 'Completed')}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F766E] rounded-lg"
                    >
                      {t('pro.markCompleted')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Inbox}
          title={t('customer.enqEmptyTitle')}
          description={
            language === 'hi'
              ? 'ग्राहकों की ओर से आने वाले प्रोजेक्ट ब्रीफ समीक्षा के लिए यहाँ दिखेंगे।'
              : 'Incoming client briefs will show up here for review and response.'
          }
        />
      )}
    </div>
  );
}
