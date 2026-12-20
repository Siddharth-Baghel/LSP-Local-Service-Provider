import { useState } from 'react';
import { Calendar, Plus, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { formatDate } from '../../utils/formatters';
import { FormField, inputClassName } from '../../components/common/FormField';

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function ProAvailabilityPage() {
  const { currentUser } = useAuth();
  const { getProfessionalById, updateProfessional } = useMarketplace();
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  const proId = currentUser?.professionalId || 'pro-arjun-mehta';
  const pro = getProfessionalById(proId);

  const [available, setAvailable] = useState(pro?.available ?? true);
  const [availabilityLabel, setAvailabilityLabel] = useState(pro?.availabilityLabel || 'Available this week');
  const [days, setDays] = useState(pro?.workingHours?.days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
  const [start, setStart] = useState(pro?.workingHours?.start || '09:30');
  const [end, setEnd] = useState(pro?.workingHours?.end || '19:00');
  const [unavailableDates, setUnavailableDates] = useState(pro?.workingHours?.unavailableDates || []);
  const [dateInput, setDateInput] = useState('');

  const toggleDay = (day) => {
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const addBlockedDate = () => {
    if (!dateInput || unavailableDates.includes(dateInput)) return;
    setUnavailableDates((prev) => [...prev, dateInput].sort());
    setDateInput('');
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfessional(proId, {
      available,
      availabilityLabel: available ? availabilityLabel : 'Currently booked',
      workingHours: { days, start, end, unavailableDates },
    });
    showToast(
      language === 'hi' ? 'उपलब्धता समय-सारणी सेव हो गई।' : 'Availability schedule saved.',
      'success'
    );
  };

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-6">
      <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">{t('pro.bookingStatusTitle')}</h2>
            <p className="text-xs text-[#64748B] mt-0.5">{t('pro.bookingStatusSub')}</p>
          </div>
          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#0F172A]">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
              className="w-4 h-4 accent-[#0F766E]"
            />
            <span>{available ? t('pro.acceptingReq') : t('pro.paused')}</span>
          </label>
        </div>

        <FormField label={language === 'hi' ? 'उपलब्धता नोट' : 'Availability Note'} htmlFor="av-label">
          <input
            id="av-label"
            type="text"
            value={availabilityLabel}
            onChange={(e) => setAvailabilityLabel(e.target.value)}
            placeholder={language === 'hi' ? 'जैसे: इस सप्ताह उपलब्ध' : 'e.g., Available this week'}
            className={inputClassName(false)}
          />
        </FormField>
      </section>

      <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">{t('pro.workingDays')}</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            {language === 'hi'
              ? 'वे दिन चुनें जब ग्राहक बुकिंग या परामर्श शेड्यूल कर सकते हैं।'
              : 'Select the days customers can schedule visits or consultations.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_DAYS.map((day) => {
            const active = days.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  active ? 'bg-[#1A2250] text-white border-[#1A2250]' : 'bg-white text-[#475569] border-[#D0D5DD]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <FormField label={t('pro.openingTime')} htmlFor="av-start">
            <input id="av-start" type="time" value={start} onChange={(e) => setStart(e.target.value)} className={inputClassName(false)} />
          </FormField>
          <FormField label={t('pro.closingTime')} htmlFor="av-end">
            <input id="av-end" type="time" value={end} onChange={(e) => setEnd(e.target.value)} className={inputClassName(false)} />
          </FormField>
        </div>
      </section>

      <section className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">{t('pro.unavailableDates')}</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            {language === 'hi'
              ? 'इन तिथियों पर ग्राहक अपॉइंटमेंट बुक नहीं कर पाएंगे।'
              : 'Customers will be blocked from booking appointments on these dates.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 max-w-sm">
          <input
            type="date"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className={`${inputClassName(false)} flex-1`}
          />
          <button
            type="button"
            onClick={addBlockedDate}
            className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-[#1A2250] bg-[#F3F4FA] rounded-lg"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('pro.blockDate')}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {unavailableDates.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] rounded-lg text-xs font-medium"
            >
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(d)}
              <button
                type="button"
                onClick={() => setUnavailableDates((prev) => prev.filter((item) => item !== d))}
                aria-label={`Unblock ${d}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
          {unavailableDates.length === 0 && (
            <p className="text-xs text-[#64748B]">
              {language === 'hi' ? 'कोई ब्लॉक तिथि सेट नहीं है।' : 'No blocked dates configured.'}
            </p>
          )}
        </div>
      </section>

      <div className="flex justify-end">
        <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors">
          {t('pro.saveAvailability')}
        </button>
      </div>
    </form>
  );
}
