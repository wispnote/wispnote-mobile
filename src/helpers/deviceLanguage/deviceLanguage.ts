import { getLocales } from 'react-native-localize';

function getDeviceLanguage(): string {
  return getLocales()[0]?.languageCode ?? 'en';
}

export default getDeviceLanguage;
