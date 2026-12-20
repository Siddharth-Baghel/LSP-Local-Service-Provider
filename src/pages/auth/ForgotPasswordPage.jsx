import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { FormField, inputClassName } from '../../components/common/FormField';
import { validateEmail } from '../../utils/formatters';

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1); // 1: request email, 2: set new password, 3: done
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRequest = (e) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) {
      setError(t('auth.errInvalidEmail'));
      return;
    }
    setStep(2);
  };

  const handleReset = (e) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError(t('auth.errPassMin'));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t('auth.errPassMatch'));
      return;
    }
    const res = resetPassword(email, newPassword);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setStep(3);
  };

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 sm:p-8 shadow-card space-y-5">
      {step === 1 && (
        <>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('auth.forgotTitle')}</h1>
            <p className="text-sm text-[#64748B] mt-1">
              {t('auth.forgotSubtitle')}
            </p>
          </div>
          <form onSubmit={handleRequest} className="space-y-4" noValidate>
            {error && <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg">{error}</p>}
            <FormField label={t('auth.emailLabel')} required htmlFor="fp-email">
              <input
                id="fp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@lsp.in"
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
            >
              {t('auth.continueReset')}
            </button>
          </form>
        </>
      )}

      {step === 2 && (
        <>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('auth.newPassTitle')}</h1>
            <p className="text-sm text-[#64748B] mt-1">
              {language === 'hi' ? 'इसके लिए पासवर्ड बदल रहे हैं:' : 'Updating password for'}{' '}
              <strong className="text-[#0F172A]">{email}</strong>
            </p>
          </div>
          <form onSubmit={handleReset} className="space-y-4" noValidate>
            {error && <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg">{error}</p>}
            <FormField label={t('auth.newPassLabel')} required htmlFor="rp-new">
              <input
                id="rp-new"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={language === 'hi' ? 'कम से कम 6 अक्षर' : 'Minimum 6 characters'}
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <FormField label={t('auth.confirmPassLabel')} required htmlFor="rp-confirm">
              <input
                id="rp-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={language === 'hi' ? 'नया पासवर्ड पुनः दर्ज करें' : 'Re-enter new password'}
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
            >
              {t('auth.saveNewPass')}
            </button>
          </form>
        </>
      )}

      {step === 3 && (
        <div className="text-center py-4 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F172A]">{t('auth.passUpdated')}</h1>
            <p className="text-sm text-[#64748B] mt-1">
              {t('auth.passUpdatedDesc')}
            </p>
          </div>
          <Link
            to="/login"
            className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-xl"
          >
            {t('auth.backToLogin')}
          </Link>
        </div>
      )}

      {step < 3 && (
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t('auth.backToLogin')}
        </Link>
      )}
    </div>
  );
}
