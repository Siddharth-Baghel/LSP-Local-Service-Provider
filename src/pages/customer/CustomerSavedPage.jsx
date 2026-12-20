import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ProfessionalCard } from '../../components/cards/ProfessionalCard';
import { EmptyState } from '../../components/common/EmptyState';
import { EnquiryModal } from '../../components/forms/EnquiryModal';
import { BookingModal } from '../../components/forms/BookingModal';

export function CustomerSavedPage() {
  const { savedIds, getProfessionalById } = useMarketplace();
  const navigate = useNavigate();
  const [activePro, setActivePro] = useState(null);
  const [modalMode, setModalMode] = useState(null);

  const savedPros = savedIds.map((id) => getProfessionalById(id)).filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Saved Professionals</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Compare bookmarked local talent and reach out whenever you are ready.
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
          title="No saved professionals yet"
          description="Tap the bookmark icon on any professional card to keep them handy here."
          actionLabel="Explore Professionals"
          onAction={() => navigate('/explore')}
        />
      )}

      <EnquiryModal open={modalMode === 'enquiry' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
      <BookingModal open={modalMode === 'booking' && Boolean(activePro)} onClose={() => setModalMode(null)} professional={activePro} />
    </div>
  );
}
