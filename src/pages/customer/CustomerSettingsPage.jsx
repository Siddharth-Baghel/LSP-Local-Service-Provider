import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { AREA_NAMES } from '../../data/locations';
import { FormField, inputClassName } from '../../components/common/FormField';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';

export function CustomerSettingsPage() {
  const { currentUser, updateCurrentUser } = useAuth();
  const { setSelectedLocation } = useMarketplace();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    area: currentUser?.area || 'Arera Colony',
    emailAlerts: true,
    smsReminders: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCurrentUser({ name: form.name.trim(), phone: form.phone.trim(), area: form.area });
    setSelectedLocation({ city: 'Bhopal', area: form.area });
    showToast(t('toasts.settingsSaved'), 'success');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('customer.settingsTitle')}</h1>
        <p className="text-sm text-[#64748B] mt-1">{t('customer.settingsSub')}</p>
      </div>

      <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl">
        <LanguageSwitcher variant="settings" />
      </div>

      <form onSubmit={handleSubmit} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label={t('auth.fullName')} required htmlFor="cust-name">
            <input
              id="cust-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className={inputClassName(false)}
            />
          </FormField>

          <FormField label={t('auth.phone')} htmlFor="cust-phone">
            <input
              id="cust-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className={inputClassName(false)}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label={t('auth.emailLabel')} htmlFor="cust-email">
            <input
              id="cust-email"
              type="email"
              disabled
              value={currentUser?.email || ''}
              className={`${inputClassName(false)} bg-[#F8F9FB] text-[#64748B]`}
            />
          </FormField>

          <FormField label={t('customer.defaultLocality')} htmlFor="cust-area">
            <select
              id="cust-area"
              value={form.area}
              onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
              className={inputClassName(false)}
            >
              {AREA_NAMES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="pt-4 border-t border-[#F1F5F9] space-y-3">
          <h2 className="text-sm font-semibold text-[#0F172A]">{t('customer.notifications')}</h2>
          <label className="flex items-center gap-2.5 text-sm text-[#334155] cursor-pointer">
            <input
              type="checkbox"
              checked={form.emailAlerts}
              onChange={(e) => setForm((p) => ({ ...p, emailAlerts: e.target.checked }))}
              className="w-4 h-4 accent-[#1A2250]"
            />
            <span>{t('customer.emailAlerts')}</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm text-[#334155] cursor-pointer">
            <input
              type="checkbox"
              checked={form.smsReminders}
              onChange={(e) => setForm((p) => ({ ...p, smsReminders: e.target.checked }))}
              className="w-4 h-4 accent-[#1A2250]"
            />
            <span>{t('customer.smsReminders')}</span>
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
          >
            {t('common.saveChanges')}
          </button>
        </div>
      </form>
    </div>
  );
}
