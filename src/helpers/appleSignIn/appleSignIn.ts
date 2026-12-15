import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';

import { IS_IOS } from 'constants/platform';

import { APPLE_SIGN_IN_CANCELED_ERROR_CODE } from './appleSignIn.constants';
import { TAppleSignInCredential, TAppleSignInError } from './appleSignIn.types';

function isAvailable(): boolean {
  return IS_IOS;
}

function isCanceled(error: unknown): boolean {
  return (error as TAppleSignInError | undefined)?.code === APPLE_SIGN_IN_CANCELED_ERROR_CODE;
}

async function requestCredential(): Promise<TAppleSignInCredential | null> {
  const nonce = Crypto.randomUUID();
  const hashedNonce = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce);

  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [AppleAuthentication.AppleAuthenticationScope.EMAIL],
      nonce: hashedNonce,
    });

    if (!credential.identityToken) {
      throw new Error('Apple returned no identity token');
    }

    return {
      idToken: credential.identityToken,
      nonce,
      authorizationCode: credential.authorizationCode ?? undefined,
    };
  } catch (error) {
    if (isCanceled(error)) {
      return null;
    }

    throw error;
  }
}

export default {
  isAvailable,
  requestCredential,
};
