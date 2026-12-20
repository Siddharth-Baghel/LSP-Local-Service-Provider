import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../hooks/useToast';

export function LanguageSwitcher({ variant = 'navbar', onChange }) {
  const { language, setLanguage, languages, currentLanguageMeta, t } = useLanguage();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSelect = (lang) => {
    if (lang.code !== language) {
      setLanguage(lang.code);
      const nextLabel = lang.code === 'hi' ? 'हिन्दी' : 'English';
      showToast(
        lang.code === 'hi'
          ? `भाषा बदलकर ${nextLabel} कर दी गई है।`
          : `Language updated to ${nextLabel}.`,
        'info',
        2600
      );
      onChange?.(lang.code);
    }
    setOpen(false);
  };

  if (variant === 'settings') {
    return (
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A]">{t('common.languagePreference')}</h3>
          <p className="text-xs text-[#64748B] mt-0.5">{t('common.languageHint')}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
          {languages.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang)}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-[#1A2250] bg-[#F3F4FA] text-[#1A2250]'
                    : 'border-[#E4E7EC] bg-white text-[#334155] hover:border-[#CBD2E1]'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{lang.nativeName}</p>
                  <p className="text-[11px] text-[#64748B]">{lang.name}</p>
                </div>
                {active && <Check className="w-4 h-4 text-[#1A2250] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language')}
        className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-medium text-[#334155] hover:text-[#0F172A] hover:bg-[#F2F4F7] rounded-lg transition-colors whitespace-nowrap shrink-0 border border-transparent hover:border-[#E4E7EC]"
      >
        <Globe className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{currentLanguageMeta.nativeName}</span>
        <span className="sm:hidden text-xs font-semibold">{currentLanguageMeta.short}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-1.5 w-44 bg-white border border-[#E4E7EC] rounded-xl shadow-card-hover py-1.5 z-50 animate-fade-in"
        >
          {languages.map((lang) => {
            const active = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(lang)}
                className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors ${
                  active
                    ? 'bg-[#F3F4FA] text-[#1A2250] font-semibold'
                    : 'text-[#334155] hover:bg-[#F8F9FB]'
                }`}
              >
                <span>
                  <span className="block text-[13px]">{lang.nativeName}</span>
                  <span className="block text-[10px] text-[#64748B]">{lang.name}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#1A2250] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
