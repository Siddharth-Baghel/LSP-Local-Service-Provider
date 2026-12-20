import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User, Briefcase, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMarketplace } from '../../context/MarketplaceContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';
import { CATEGORIES } from '../../data/categories';
import { AREA_NAMES } from '../../data/locations';
import { FormField, inputClassName } from '../../components/common/FormField';
import { validateEmail, validatePhone } from '../../utils/formatters';

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'professional' ? 'professional' : 'customer';

  const { registerCustomer, registerProfessional } = useAuth();
  const { createProfessionalProfile } = useMarketplace();
  const { t, localizeCategory, language } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState(initialRole);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    city: 'Bhopal',
    area: 'MP Nagar',
    category: 'creative',
    title: '',
    experience: '3',
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('auth.errNameReq');
    if (!validateEmail(form.email)) next.email = t('auth.errInvalidEmail');
    if (form.password.length < 6) next.password = t('auth.errPassMin');
    if (role === 'professional') {
      if (!validatePhone(form.phone)) next.phone = t('auth.errPhoneReq');
      if (!form.title.trim()) next.title = t('auth.errTitleReq');
      if (!form.city.trim()) next.city = t('auth.errCityReq');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (role === 'customer') {
      const res = registerCustomer(form);
      if (!res.ok) {
        setErrors({ email: res.error });
        return;
      }
      showToast(
        language === 'hi'
          ? 'LSP (लोकल सर्विस प्रोवाइडर) में स्वागत है! आपका ग्राहक खाता तैयार है।'
          : 'Welcome to LSP (Local Service Provider)! Your customer account is ready.',
        'success'
      );
      navigate('/customer/dashboard');
    } else {
      const res = registerProfessional(form);
      if (!res.ok) {
        setErrors({ email: res.error });
        return;
      }
      createProfessionalProfile({
        id: res.professionalId,
        name: form.name.trim(),
        email: form.email.trim(),
        category: form.category,
        title: form.title.trim(),
        city: form.city.trim(),
        area: form.area,
        experience: form.experience,
      });
      showToast(
        language === 'hi'
          ? 'विशेषज्ञ खाता बन गया! ग्राहकों का भरोसा बढ़ाने के लिए प्रोफ़ाइल पूरी करें।'
          : 'Professional account created! Complete your profile to stand out.',
        'success'
      );
      navigate('/professional/dashboard');
    }
  };

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 sm:p-8 shadow-card space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">{t('auth.registerTitle')}</h1>
        <p className="text-sm text-[#64748B] mt-1">
          {t('auth.registerSubtitle')}
        </p>
      </div>

      {/* Role Selector */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setRole('customer');
            setErrors({});
          }}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            role === 'customer'
              ? 'border-[#1A2250] bg-[#F3F4FA] text-[#1A2250]'
              : 'border-[#E4E7EC] bg-white text-[#475569] hover:border-[#CBD2E1]'
          }`}
        >
          <User className="w-4 h-4 mb-1.5" />
          <p className="text-sm font-semibold text-[#0F172A]">{t('auth.roleCustomer')}</p>
          <p className="text-[11px] text-[#64748B]">{t('auth.roleCustomerDesc')}</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setRole('professional');
            setErrors({});
          }}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            role === 'professional'
              ? 'border-[#1A2250] bg-[#F3F4FA] text-[#1A2250]'
              : 'border-[#E4E7EC] bg-white text-[#475569] hover:border-[#CBD2E1]'
          }`}
        >
          <Briefcase className="w-4 h-4 mb-1.5" />
          <p className="text-sm font-semibold text-[#0F172A]">{t('auth.rolePro')}</p>
          <p className="text-[11px] text-[#64748B]">{t('auth.roleProDesc')}</p>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField label={t('auth.fullName')} required htmlFor="reg-name" error={errors.name}>
          <input
            id="reg-name"
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder={language === 'hi' ? 'जैसे: प्रिया शर्मा' : 'e.g., Priya Sharma'}
            className={inputClassName(Boolean(errors.name))}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FormField label={t('auth.emailLabel')} required htmlFor="reg-email" error={errors.email}>
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="name@example.com"
              className={inputClassName(Boolean(errors.email))}
            />
          </FormField>

          <FormField
            label={t('auth.phone')}
            required={role === 'professional'}
            htmlFor="reg-phone"
            error={errors.phone}
          >
            <input
              id="reg-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+91 98260 00000"
              className={inputClassName(Boolean(errors.phone))}
            />
          </FormField>
        </div>

        <FormField label={t('auth.passwordLabel')} required htmlFor="reg-pass" error={errors.password}>
          <input
            id="reg-pass"
            type="password"
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            placeholder={language === 'hi' ? 'कम से कम 6 अक्षर' : 'Minimum 6 characters'}
            className={inputClassName(Boolean(errors.password))}
          />
        </FormField>

        {role === 'professional' ? (
          <div className="pt-3 border-t border-[#F1F5F9] space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField label={t('auth.category')} required htmlFor="reg-cat">
                <select
                  id="reg-cat"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className={inputClassName(false)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {localizeCategory(cat).name}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label={t('auth.expYears')} htmlFor="reg-exp">
                <input
                  id="reg-exp"
                  type="number"
                  min="0"
                  max="45"
                  value={form.experience}
                  onChange={(e) => updateField('experience', e.target.value)}
                  className={inputClassName(false)}
                />
              </FormField>
            </div>

            <FormField label={t('auth.proTitle')} required htmlFor="reg-title" error={errors.title}>
              <input
                id="reg-title"
                type="text"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'जैसे: वेडिंग फोटोग्राफर, इलेक्ट्रीशियन'
                    : 'e.g., Wedding Photographer, Electrician'
                }
                className={inputClassName(Boolean(errors.title))}
              />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField label={t('auth.city')} required htmlFor="reg-city" error={errors.city}>
                <input
                  id="reg-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className={inputClassName(Boolean(errors.city))}
                />
              </FormField>

              <FormField label={t('auth.primaryArea')} htmlFor="reg-area">
                <select
                  id="reg-area"
                  value={form.area}
                  onChange={(e) => updateField('area', e.target.value)}
                  className={inputClassName(false)}
                >
                  {AREA_NAMES.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
          </div>
        ) : (
          <FormField label={t('auth.preferredArea')} htmlFor="reg-area-cust">
            <select
              id="reg-area-cust"
              value={form.area}
              onChange={(e) => updateField('area', e.target.value)}
              className={inputClassName(false)}
            >
              {AREA_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </FormField>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
        >
          {role === 'professional' ? t('auth.createProBtn') : t('auth.createCustBtn')}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <p className="text-xs text-center text-[#64748B] pt-2 border-t border-[#F1F5F9]">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="font-semibold text-[#1A2250] hover:underline">
          {t('auth.loginHere')}
        </Link>
      </p>
    </div>
  );
}
