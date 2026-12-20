/**
 * Registry of supported interface languages.
 * To add a new Indian language (e.g., Marathi, Bengali, Tamil, Gujarati):
 * 1. Create `src/i18n/translations/<code>.js` matching the keys in `en.js`.
 * 2. Register it here and in `src/context/LanguageContext.jsx`.
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', short: 'EN', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', short: 'हि', dir: 'ltr' },
];

export const DEFAULT_LANGUAGE = 'en';

export function getLanguageMeta(code) {
  return SUPPORTED_LANGUAGES.find((lang) => lang.code === code) || SUPPORTED_LANGUAGES[0];
}
