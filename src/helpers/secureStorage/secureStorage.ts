import * as Keychain from 'react-native-keychain';

import { TOKENS_SERVICE, TOKENS_USERNAME } from './secureStorage.constants';
import { TTokens } from './secureStorage.types';

// The keychain is async and the request interceptor runs on every call, so the tokens are
// kept in memory after the first read.
let cachedTokens: TTokens | null = null;

async function loadTokens(): Promise<TTokens | null> {
  try {
    const credentials = await Keychain.getGenericPassword({ service: TOKENS_SERVICE });

    cachedTokens = credentials ? (JSON.parse(credentials.password) as TTokens) : null;
  } catch {
    cachedTokens = null;
  }

  return cachedTokens;
}

function getTokens(): TTokens | null {
  return cachedTokens;
}

async function saveTokens(tokens: TTokens): Promise<void> {
  cachedTokens = tokens;
  await Keychain.setGenericPassword(TOKENS_USERNAME, JSON.stringify(tokens), {
    service: TOKENS_SERVICE,
  });
}

async function removeTokens(): Promise<void> {
  cachedTokens = null;
  await Keychain.resetGenericPassword({ service: TOKENS_SERVICE });
}

export default {
  loadTokens,
  getTokens,
  saveTokens,
  removeTokens,
};
