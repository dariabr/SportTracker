import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';

import en from './translations/en.json';
import cs from './translations/cs.json';

const resources = {
  en: { translation: en },
  cs: { translation: cs },
};

const getLanguageFromStoreOrLocal = () => {
  const locales = RNLocalize.getLocales();
  let currentLanguage = locales.length ? locales[0].languageCode : 'en';

  if (!['en', 'cs'].includes(currentLanguage)) {
    currentLanguage = 'en';
  }

  return currentLanguage;
};

i18n.use(initReactI18next).init({
  resources,
  lng: getLanguageFromStoreOrLocal(),
  fallbackLng: 'en',
  debug: true,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
