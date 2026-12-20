import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, getLanguageMeta } from '../i18n/languages';
import { en } from '../i18n/translations/en';
import { hi } from '../i18n/translations/hi';
import { readStorage, writeStorage } from '../utils/storage';

const DICTIONARIES = { en, hi };
const STORAGE_KEY = 'language';

const LanguageContext = createContext(null);

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = readStorage(STORAGE_KEY, DEFAULT_LANGUAGE);
    return DICTIONARIES[saved] ? saved : DEFAULT_LANGUAGE;
  });

  const setLanguage = useCallback((code) => {
    if (!DICTIONARIES[code]) return;
    setLanguageState(code);
    writeStorage(STORAGE_KEY, code);
  }, []);

  useEffect(() => {
    const meta = getLanguageMeta(language);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir || 'ltr';
  }, [language]);

  const t = useCallback(
    (key, vars = {}) => {
      const activeDict = DICTIONARIES[language] || en;
      let template = resolvePath(activeDict, key);
      if (template === undefined) {
        template = resolvePath(en, key);
      }
      if (typeof template !== 'string') return template ?? key;
      return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
    },
    [language]
  );

  const localizeCategory = useCallback(
    (catId, field = 'name') => {
      const val = resolvePath(DICTIONARIES[language] || en, `categories.${catId}.${field}`);
      if (val) return val;
      return resolvePath(en, `categories.${catId}.${field}`) || catId;
    },
    [language]
  );

  const localizeStatus = useCallback(
    (status) => {
      return resolvePath(DICTIONARIES[language] || en, `status.${status}`) || status;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languages: SUPPORTED_LANGUAGES,
      currentLanguageMeta: getLanguageMeta(language),
      t,
      localizeCategory,
      localizeStatus,
    }),
    [language, setLanguage, t, localizeCategory, localizeStatus]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
