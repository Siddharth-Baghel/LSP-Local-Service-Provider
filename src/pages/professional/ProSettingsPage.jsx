import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { FormField, inputClassName } from '../../components/common/FormField';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';

export function ProSettingsPage() {
  const { currentUser, updateCurrentUser } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    phone: currentUser?.phone || '+91 94250 88109',
    city: currentUser?.city || 'Bhopal',
    instantAlerts: true,
    weeklyDigest: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCurrentUser({ phone: form.phone, city: form.city });
    showToast(t('toasts.settingsSaved'), 'success');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl">
        <LanguageSwitcher variant="settings" />
      </div>

      <form onSubmit={handleSubmit} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl space-y-5">
        <h2 className="text-base font-semibold text-[#0F172A]">{t('pro.accountPrefs')}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label={t('auth.emailLabel')} htmlFor="ps-email">
            <input id="ps-email" type="email" disabled value={currentUser?.email || ''} className={`${inputClassName(false)} bg-[#F8F9FB] text-[#64748B]`} />
          </FormField>
          <FormField label={t('auth.phone')} htmlFor="ps-phone">
            <input id="ps-phone" type="tel" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={inputClassName(false)} />
          </FormField>
        </div>

        <FormField label={t('auth.city')} htmlFor="ps-city">
          <input id="ps-city" type="text" value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className={inputClassName(false)} />
        </FormField>

        <div className="pt-4 border-t border-[#F1F5F9] space-y-3">
          <h3 className="text-sm font-semibold text-[#0F172A]">{t('customer.notifications')}</h3>
          <label className="flex items-center gap-2.5 text-sm text-[#334155] cursor-pointer">
            <input
              type="checkbox"
              checked={form.instantAlerts}
              onChange={(e) => setForm((p) => ({ ...p, instantAlerts: e.target.checked }))}
              className="w-4 h-4 accent-[#1A2250]"
            />
            <span>{t('customer.emailAlerts')}</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm text-[#334155] cursor-pointer">
            <input
              type="checkbox"
              checked={form.weeklyDigest}
              onChange={(e) => setForm((p) => ({ ...p, weeklyDigest: e.target.checked }))}
              className="w-4 h-4 accent-[#1A2250]"
            />
            <span>{t('customer.smsReminders')}</span>
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <button type="submit" className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors">
            {t('pro.saveSettings')}
          </button>
        </div>
      </form>

      <div className="p-6 bg-white border border-[#E4E7EC] rounded-2xl flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#0F172A]">{t('pro.apiReadyTitle')}</h3>
          <p className="text-xs text-[#64748B] leading-relaxed">{t('pro.apiReadyDesc')}</p>
        </div>
      </div>
    </div>
  );
}
