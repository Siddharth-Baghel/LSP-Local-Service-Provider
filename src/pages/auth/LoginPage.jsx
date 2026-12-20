import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { FormField, inputClassName } from '../../components/common/FormField';
import { validateEmail } from '../../utils/formatters';

export function LoginPage() {
  const { login, loginAsDemo } = useAuth();
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) {
      setError(t('auth.errInvalidEmail'));
      return;
    }
    if (!password) {
      setError(t('auth.errPasswordReq'));
      return;
    }
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    showToast(
      language === 'hi'
        ? `वापसी पर स्वागत है, ${res.user.name.split(' ')[0]}!`
        : `Welcome back, ${res.user.name.split(' ')[0]}!`,
      'success'
    );
    navigate(res.user.role === 'professional' ? '/professional/dashboard' : '/customer/dashboard');
  };

  const handleQuickDemo = (role) => {
    const res = loginAsDemo(role);
    if (res.ok) {
      showToast(
        language === 'hi'
          ? `डेमो ${role === 'professional' ? 'विशेषज्ञ' : 'ग्राहक'} खाते में लॉग इन हो गए।`
          : `Signed in as demo ${role === 'professional' ? 'professional' : 'customer'}.`,
        'success'
      );
      navigate(role === 'professional' ? '/professional/dashboard' : '/customer/dashboard');
    }
  };

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 sm:p-8 shadow-card space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('auth.loginTitle')}</h1>
        <p className="text-sm text-[#64748B] mt-1">
          {t('auth.loginSubtitle')}
        </p>
      </div>

      {/* Quick demo access */}
      <div className="p-4 bg-[#F8F9FB] border border-[#E4E7EC] rounded-xl space-y-2.5">
        <p className="text-xs font-semibold text-[#475569]">{t('auth.quickDemo')}</p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleQuickDemo('customer')}
            className="px-3 py-2 text-xs font-semibold text-[#1A2250] bg-white border border-[#D0D5DD] hover:border-[#1A2250] rounded-lg transition-colors"
          >
            {t('auth.customerDemo')}
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('professional')}
            className="px-3 py-2 text-xs font-semibold text-[#0F766E] bg-white border border-[#D0D5DD] hover:border-[#0F766E] rounded-lg transition-colors"
          >
            {t('auth.proDemo')}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
          >
            {error}
          </div>
        )}

        <FormField label={t('auth.emailLabel')} required htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@lsp.in"
            className={inputClassName(Boolean(error))}
            autoComplete="email"
          />
        </FormField>

        <FormField label={t('auth.passwordLabel')} required htmlFor="login-password">
          <div className="relative">
            <input
              id="login-password"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={language === 'hi' ? 'पासवर्ड दर्ज करें' : 'Enter password'}
              className={`${inputClassName(Boolean(error))} pr-10`}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A]"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </FormField>

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-[#1A2250] hover:underline">
            {t('auth.forgotLink')}
          </Link>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
        >
          {t('common.login')}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <p className="text-xs text-center text-[#64748B] pt-2 border-t border-[#F1F5F9]">
        {t('auth.newToLsp')}{' '}
        <Link to="/register" className="font-semibold text-[#1A2250] hover:underline">
          {t('auth.createAccount')}
        </Link>
      </p>
    </div>
  );
}
