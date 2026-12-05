import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from 'translations';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
  },
  lng: 'en',
  fallbackLng: 'en',
  // Keys are flat ("screens.home.title"), and a backend errorMessage that is not a key is
  // rendered as it arrives, so neither separator may split it.
  keySeparator: false,
  nsSeparator: false,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
