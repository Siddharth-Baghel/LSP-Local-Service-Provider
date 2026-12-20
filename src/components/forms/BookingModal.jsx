import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Modal } from '../common/Modal';
import { FormField, inputClassName } from '../common/FormField';
import { TIME_SLOTS } from '../../data/initialState';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';

export function BookingModal({ open, onClose, professional, initialService = null }) {
  const { currentUser } = useAuth();
  const { createBooking } = useMarketplace();
  const { t, language } = useLanguage();
  const { showToast } = useToast();

  const defaultService = initialService || professional?.services?.[0] || {
    name: professional?.title || 'Standard Service',
    price: professional?.startingPrice || 500,
    unit: professional?.priceUnit || 'visit',
  };

  const [step, setStep] = useState(1); // 1: details, 2: review, 3: confirmed
  const [form, setForm] = useState({
    serviceName: defaultService.name,
    date: '2026-12-24',
    timeSlot: TIME_SLOTS[2],
    location: currentUser?.area ? `${currentUser.area}, Bhopal` : 'Arera Colony, Bhopal',
    requirement: '',
    customerName: currentUser?.name || '',
    customerEmail: currentUser?.email || '',
    customerPhone: currentUser?.phone || '+91 ',
  });
  const [errors, setErrors] = useState({});
  const [bookingRecord, setBookingRecord] = useState(null);

  useEffect(() => {
    if (open && professional) {
      const targetSvc = initialService || professional.services?.[0];
      setForm((prev) => ({
        ...prev,
        serviceName: targetSvc?.name || professional.title || 'Standard Service',
        customerName: prev.customerName || currentUser?.name || '',
        customerEmail: prev.customerEmail || currentUser?.email || '',
        customerPhone: prev.customerPhone || currentUser?.phone || '+91 ',
      }));
      setStep(1);
      setErrors({});
      setBookingRecord(null);
    }
  }, [open, professional, initialService, currentUser]);

  if (!professional) return null;

  const selectedService =
    (professional.services || []).find((s) => s.name === form.serviceName) || defaultService;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleClose = () => {
    setStep(1);
    setErrors({});
    setBookingRecord(null);
    onClose?.();
  };

  const handleNextToReview = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.date) {
      next.date = language === 'hi' ? 'पसंदीदा तिथि चुनें।' : 'Choose a preferred date.';
    }
    if (professional.workingHours?.unavailableDates?.includes(form.date)) {
      next.date =
        language === 'hi'
          ? `${professional.name} इस तिथि पर उपलब्ध नहीं हैं।`
          : `${professional.name} is unavailable on this date.`;
    }
    if (!form.location.trim()) {
      next.location =
        language === 'hi' ? 'कृपया सेवा का पता दर्ज करें।' : 'Please enter the service location.';
    }
    if (!form.customerName.trim()) next.customerName = t('auth.errNameReq');
    if (!form.requirement.trim()) {
      next.requirement =
        language === 'hi'
          ? 'अपनी आवश्यकता का संक्षिप्त विवरण दें।'
          : 'Briefly describe what you need.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setStep(2);
  };

  const handleConfirmBooking = () => {
    const record = createBooking({
      professionalId: professional.id,
      customerId: currentUser?.id || 'usr-guest',
      customerName: form.customerName.trim(),
      customerEmail: (form.customerEmail || 'guest@lsp.in').trim(),
      customerPhone: form.customerPhone.trim(),
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      date: form.date,
      timeSlot: form.timeSlot,
      location: form.location.trim(),
      requirement: form.requirement.trim(),
    });
    setBookingRecord(record);
    setStep(3);
    showToast(
      language === 'hi'
        ? `बुकिंग अनुरोध ${record.id} बन गया है।`
        : `Booking request ${record.id} created.`,
      'success'
    );
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={
        step === 3
          ? t('modals.bkgDoneTitle')
          : step === 2
          ? t('modals.bkgReviewTitle')
          : t('modals.bkgTitle', { name: professional.name })
      }
      subtitle={
        step < 3
          ? `${professional.title} · ${language === 'hi' ? `चरण ${step} / 2` : `Step ${step} of 2`}`
          : undefined
      }
      maxWidth="max-w-xl"
    >
      {step === 1 && (
        <form onSubmit={handleNextToReview} className="space-y-4" noValidate>
          <FormField label={t('modals.selectService')} required htmlFor="bkg-service">
            <select
              id="bkg-service"
              value={form.serviceName}
              onChange={(e) => updateField('serviceName', e.target.value)}
              className={inputClassName(false)}
            >
              {(professional.services || [defaultService]).map((srv) => (
                <option key={srv.id || srv.name} value={srv.name}>
                  {srv.name} — {formatCurrency(srv.price)}/{srv.unit || 'visit'}
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label={t('modals.preferredDate')} required htmlFor="bkg-date" error={errors.date}>
              <input
                id="bkg-date"
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                className={inputClassName(Boolean(errors.date))}
              />
            </FormField>

            <FormField label={t('modals.yourName')} required htmlFor="bkg-name" error={errors.customerName}>
              <input
                id="bkg-name"
                type="text"
                value={form.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                placeholder={language === 'hi' ? 'पूरा नाम' : 'Full name'}
                className={inputClassName(Boolean(errors.customerName))}
              />
            </FormField>
          </div>

          <FormField label={t('modals.selectTime')} required>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = form.timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateField('timeSlot', slot)}
                    className={`py-2 px-2 text-xs font-medium rounded-lg border transition-colors tabular-nums whitespace-nowrap ${
                      active
                        ? 'bg-[#1A2250] text-white border-[#1A2250]'
                        : 'bg-white text-[#334155] border-[#D0D5DD] hover:border-[#1A2250]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </FormField>

          <FormField label={t('modals.serviceLocation')} required htmlFor="bkg-loc" error={errors.location}>
            <input
              id="bkg-loc"
              type="text"
              value={form.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'मकान/फ्लैट, गली, इलाका, भोपाल'
                  : 'House/Flat, Street, Locality, Bhopal'
              }
              className={inputClassName(Boolean(errors.location))}
            />
          </FormField>

          <FormField
            label={t('modals.describeReq')}
            required
            htmlFor="bkg-req"
            error={errors.requirement}
          >
            <textarea
              id="bkg-req"
              rows={3}
              value={form.requirement}
              onChange={(e) => updateField('requirement', e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'विवरण साझा करें ताकि विशेषज्ञ पूरी तैयारी के साथ आ सकें...'
                  : 'Share details so the professional arrives prepared...'
              }
              className={inputClassName(Boolean(errors.requirement))}
            />
          </FormField>

          <div className="flex items-center justify-between pt-3 border-t border-[#E4E7EC]">
            <div className="text-xs text-[#64748B] tabular-nums">
              {t('modals.estimatedFee')}{' '}
              <span className="font-semibold text-[#0F172A]">
                {formatCurrency(selectedService.price)}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-[#475569] hover:bg-[#F2F4F7] rounded-lg transition-colors"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors"
              >
                {t('common.reviewDetails')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="bg-[#F8F9FB] border border-[#E4E7EC] rounded-xl p-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4 pb-3 border-b border-[#E4E7EC]">
              <div>
                <p className="text-xs text-[#64748B]">{language === 'hi' ? 'सेवा' : 'Service'}</p>
                <p className="font-semibold text-[#0F172A] mt-0.5">{selectedService.name}</p>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-xs text-[#64748B]">{t('modals.estimatedFee')}</p>
                <p className="font-semibold text-[#0F172A] mt-0.5">
                  {formatCurrency(selectedService.price)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#334155]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#64748B]" />
                <span>{formatDate(form.date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#64748B]" />
                <span className="tabular-nums">{form.timeSlot}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#64748B] shrink-0" />
                <span>{form.location}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E4E7EC]">
              <p className="text-xs text-[#64748B] mb-1">
                {language === 'hi' ? 'आवश्यकता नोट्स' : 'Requirement Notes'}
              </p>
              <p className="text-xs text-[#334155] leading-relaxed">{form.requirement}</p>
            </div>
          </div>

          <p className="text-xs text-[#64748B]">
            {t('modals.noChargeNote', { name: professional.name })}
          </p>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#475569] hover:bg-[#F2F4F7] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('common.edit')}
            </button>
            <button
              type="button"
              onClick={handleConfirmBooking}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors"
            >
              {t('common.confirm')}
            </button>
          </div>
        </div>
      )}

      {step === 3 && bookingRecord && (
        <div className="text-center py-4 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#0F172A]">{t('modals.bkgDoneTitle')}</h3>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
              {language === 'hi' ? 'बुकिंग आईडी' : 'Booking ID'}{' '}
              <span className="font-mono font-medium text-[#0F172A]">{bookingRecord.id}</span>{' '}
              {language === 'hi'
                ? `${professional.name} को ${formatDate(bookingRecord.date)}, ${bookingRecord.timeSlot} के लिए भेज दी गई है।`
                : `has been sent to ${professional.name} for ${formatDate(bookingRecord.date)} at ${bookingRecord.timeSlot}.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-[#334155] bg-[#F2F4F7] hover:bg-[#E4E7EC] rounded-lg transition-colors"
            >
              {t('common.close')}
            </button>
            {currentUser?.role === 'customer' && (
              <Link
                to="/customer/bookings"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors"
              >
                {t('modals.trackBooking')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
