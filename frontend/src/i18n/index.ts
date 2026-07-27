import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import sw from './locales/sw.json';

const SAVED_LANG_KEY = 'ustawi_lang';

const savedLang = localStorage.getItem(SAVED_LANG_KEY);
const initialLng = savedLang === 'sw' || savedLang === 'en' ? savedLang : 'en';

function applyDocumentLanguage(lang: 'en' | 'sw') {
  const root = document.documentElement;
  root.lang = lang === 'sw' ? 'sw' : 'en';
  // Stop Chrome/Edge "Translate this page?" on every refresh
  root.setAttribute('translate', 'no');
  root.classList.add('notranslate');
  document.body?.setAttribute('translate', 'no');
  document.body?.classList.add('notranslate');
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    sw: { translation: sw },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export function setAppLanguage(lang: 'en' | 'sw') {
  localStorage.setItem(SAVED_LANG_KEY, lang);
  applyDocumentLanguage(lang);
  return i18n.changeLanguage(lang);
}

applyDocumentLanguage(initialLng);

export default i18n;
