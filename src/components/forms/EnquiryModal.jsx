import { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Modal } from '../common/Modal';
import { FormField, inputClassName } from '../common/FormField';
import { BUDGET_RANGES } from '../../data/initialState';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { validateEmail } from '../../utils/formatters';

export function EnquiryModal({ open, onClose, professional, initialService = '' }) {
  const { currentUser } = useAuth();
  const { submitEnquiry } = useMarketplace();
  const { t, localizeStatus, language } = useLanguage();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    projectTitle: '',
    serviceName: initialService || professional?.services?.[0]?.name || professional?.title || '',
    budgetRange: BUDGET_RANGES[1],
    expectedDate: '',
    description: '',
    requirements: '',
    customerName: currentUser?.name || '',
    customerEmail: currentUser?.email || '',
    customerPhone: currentUser?.phone || '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (open && professional) {
      setForm((prev) => ({
        ...prev,
        serviceName: initialService || professional.services?.[0]?.name || professional.title || '',
        customerName: prev.customerName || currentUser?.name || '',
        customerEmail: prev.customerEmail || currentUser?.email || '',
        customerPhone: prev.customerPhone || currentUser?.phone || '',
      }));
      setErrors({});
      setSubmittedRecord(null);
    }
  }, [open, professional, initialService, currentUser]);

  if (!professional) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleClose = () => {
    setSubmittedRecord(null);
    setErrors({});
    onClose?.();
  };

  const validate = () => {
    const next = {};
    if (!form.projectTitle.trim()) {
      next.projectTitle =
        language === 'hi'
          ? 'कृपया प्रोजेक्ट का संक्षिप्त शीर्षक लिखें।'
          : 'Please enter a short project title.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description =
        language === 'hi'
          ? 'अपने प्रोजेक्ट का कम से कम 15 अक्षरों में विवरण दें।'
          : 'Describe your project in at least 15 characters.';
    }
    if (!form.customerName.trim()) {
      next.customerName = t('auth.errNameReq');
    }
    if (!validateEmail(form.customerEmail)) {
      next.customerEmail = t('auth.errInvalidEmail');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const record = submitEnquiry({
      professionalId: professional.id,
      customerId: currentUser?.id || 'usr-guest',
      customerName: form.customerName.trim(),
      customerEmail: form.customerEmail.trim(),
      customerPhone: form.customerPhone.trim(),
      serviceName: form.serviceName || professional.title,
      projectTitle: form.projectTitle.trim(),
      description: form.description.trim(),
      budgetRange: form.budgetRange,
      expectedDate: form.expectedDate,
      requirements: form.requirements.trim(),
    });

    setSubmittedRecord(record);
    showToast(
      language === 'hi'
        ? `पूछताछ ${record.id} ${professional.name} को भेज दी गई है।`
        : `Enquiry ${record.id} sent to ${professional.name}.`,
      'success'
    );
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={
        submittedRecord
          ? t('modals.enqSentTitle')
          : t('modals.enqTitle', { name: professional.name })
      }
      subtitle={submittedRecord ? undefined : `${professional.title} · ${professional.responseTime}`}
      maxWidth="max-w-xl"
    >
      {submittedRecord ? (
        <div className="text-center py-4 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#0F172A]">{t('modals.enqSuccessHead')}</h3>
            <p className="text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
              {language === 'hi' ? 'संदर्भ' : 'Reference'}{' '}
              <span className="font-mono font-medium text-[#0F172A]">{submittedRecord.id}</span>{' '}
              {language === 'hi'
                ? `${professional.name} के साथ साझा किया गया है। आप अपनी पूछताछ सूची में स्थिति ट्रैक कर सकते हैं।`
                : `has been shared with ${professional.name}. You can track status updates in your enquiries list.`}
            </p>
          </div>
          <div className="bg-[#F8F9FB] border border-[#E4E7EC] rounded-xl p-4 text-left text-xs space-y-2 max-w-md mx-auto">
            <div className="flex justify-between gap-2">
              <span className="text-[#64748B]">{t('modals.projectTitle')}</span>
              <span className="font-medium text-[#0F172A] text-right">{submittedRecord.projectTitle}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#64748B]">{t('modals.budgetRange')}</span>
              <span className="font-medium text-[#0F172A] tabular-nums">{submittedRecord.budgetRange}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#64748B]">{language === 'hi' ? 'स्थिति' : 'Status'}</span>
              <span className="font-medium text-[#92400E]">{localizeStatus(submittedRecord.status)}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-[#334155] bg-[#F2F4F7] hover:bg-[#E4E7EC] rounded-lg transition-colors"
            >
              {t('common.done')}
            </button>
            {currentUser?.role === 'customer' && (
              <Link
                to="/customer/enquiries"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors"
              >
                {t('modals.viewMyEnquiries')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField label={t('modals.projectTitle')} required htmlFor="enq-title" error={errors.projectTitle}>
            <input
              id="enq-title"
              type="text"
              value={form.projectTitle}
              onChange={(e) => updateField('projectTitle', e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'जैसे: शाहपुरा में नए कैफे के लिए ब्रांड पहचान'
                  : 'e.g., Brand identity for new cafe in Shahpura'
              }
              className={inputClassName(Boolean(errors.projectTitle))}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label={t('modals.requiredService')} htmlFor="enq-service">
              <select
                id="enq-service"
                value={form.serviceName}
                onChange={(e) => updateField('serviceName', e.target.value)}
                className={inputClassName(false)}
              >
                {(professional.services || []).map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name}
                  </option>
                ))}
                <option value="Custom Scope">
                  {language === 'hi' ? 'कस्टम आवश्यकता' : 'Custom Scope'}
                </option>
              </select>
            </FormField>

            <FormField label={t('modals.budgetRange')} htmlFor="enq-budget">
              <select
                id="enq-budget"
                value={form.budgetRange}
                onChange={(e) => updateField('budgetRange', e.target.value)}
                className={inputClassName(false)}
              >
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label={t('modals.expectedDate')} htmlFor="enq-date">
            <input
              id="enq-date"
              type="date"
              value={form.expectedDate}
              onChange={(e) => updateField('expectedDate', e.target.value)}
              className={inputClassName(false)}
            />
          </FormField>

          <FormField
            label={t('modals.projectDesc')}
            required
            htmlFor="enq-desc"
            error={errors.description}
          >
            <textarea
              id="enq-desc"
              rows={3}
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'अपने लक्ष्य, डिलीवरेबल्स और संदर्भ साझा करें...'
                  : 'Share your goals, deliverables, and context...'
              }
              className={inputClassName(Boolean(errors.description))}
            />
          </FormField>

          <FormField label={t('modals.additionalReq')} htmlFor="enq-req">
            <textarea
              id="enq-req"
              rows={2}
              value={form.requirements}
              onChange={(e) => updateField('requirements', e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'पसंदीदा शैली, संदर्भ या स्थान नोट्स (वैकल्पिक)'
                  : 'Preferred style, references, or location notes (optional)'
              }
              className={inputClassName(false)}
            />
          </FormField>

          <div className="pt-3 border-t border-[#E4E7EC] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label={t('modals.yourName')} required htmlFor="enq-name" error={errors.customerName}>
              <input
                id="enq-name"
                type="text"
                value={form.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                placeholder={language === 'hi' ? 'पूरा नाम' : 'Full name'}
                className={inputClassName(Boolean(errors.customerName))}
              />
            </FormField>
            <FormField label={t('auth.emailLabel')} required htmlFor="enq-email" error={errors.customerEmail}>
              <input
                id="enq-email"
                type="email"
                value={form.customerEmail}
                onChange={(e) => updateField('customerEmail', e.target.value)}
                placeholder="you@example.com"
                className={inputClassName(Boolean(errors.customerEmail))}
              />
            </FormField>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F2F4F7] rounded-lg transition-colors"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors"
            >
              {t('modals.submitEnquiry')}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
