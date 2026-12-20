import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { EmptyState } from '../../components/common/EmptyState';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function CustomerSavedPage() {
  const { savedIds, getProfessionalById } = useMarketplace();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activePro, setActivePro] = useState(null);
  const [modalMode, setModalMode] = useState(null);

  const savedPros = savedIds.map((id) => getProfessionalById(id)).filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('customer.savedTitle')}</h1>
        <p className="text-sm text-[#64748B] mt-1">
          {t('customer.savedSub')}
        </p>
      </div>

      {savedPros.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedPros.map((pro) => (
            <ProfessionalCard
              key={pro.id}
              professional={pro}
              onContact={(p) => {
                setActivePro(p);
                setModalMode(p.engagementType === 'booking' ? 'booking' : 'enquiry');
              }}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title={t('customer.savedEmptyTitle')}
          description={t('customer.savedEmptyDesc')}
          actionLabel={t('nav.explorePros')}
          onAction={() => navigate('/explore')}
        />
      )}

      <EnquiryModal open={modalMode === 'enquiry' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
      <BookingModal open={modalMode === 'booking' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
    </div>
  );
}
