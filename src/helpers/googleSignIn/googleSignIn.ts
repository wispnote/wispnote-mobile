import Config from 'react-native-config';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';

import { IS_IOS } from 'constants/platform';

let isConfigured = false;

function isAvailable(): boolean {
  if (IS_IOS) {
    return !!Config.GOOGLE_WEB_CLIENT_ID && !!Config.GOOGLE_IOS_CLIENT_ID;
  }

  return !!Config.GOOGLE_WEB_CLIENT_ID;
}

function configure(): void {
  if (isConfigured) {
    return;
  }

  // The ID token is issued for the web client; the backend accepts that audience.
  GoogleSignin.configure({
    webClientId: Config.GOOGLE_WEB_CLIENT_ID,
    iosClientId: Config.GOOGLE_IOS_CLIENT_ID,
  });
  isConfigured = true;
}

// Resolves with the ID token, or null when the user closes the account picker.
async function requestIdToken(): Promise<string | null> {
  configure();
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

  const response = await GoogleSignin.signIn();

  if (!isSuccessResponse(response)) {
    return null;
  }

  return response.data.idToken;
}

// Google keeps the last account selected; clearing it makes the picker show again next time.
async function clear(): Promise<void> {
  if (!isAvailable()) {
    return;
  }

  configure();
  await GoogleSignin.signOut();
}

export default {
  isAvailable,
  requestIdToken,
  clear,
};
