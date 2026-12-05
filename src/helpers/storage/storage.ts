import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS, STORAGE_PREFIX } from './storage.constants';

// Resolves with undefined when nothing is stored. Rejects when the read itself fails, so a caller
// that writes back what it read can tell the two apart and not overwrite data it never saw.
async function readStorage<T>(key: STORAGE_KEYS): Promise<T | undefined> {
  const data = await AsyncStorage.getItem(`${STORAGE_PREFIX}${key}`);

  return data === null ? undefined : (JSON.parse(data) as T);
}

async function writeStorage<T>(key: STORAGE_KEYS, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // A failed write only loses the on-disk copy; the in-memory state is still current.
  }
}

async function removeStorage(key: STORAGE_KEYS): Promise<void> {
  try {
    await AsyncStorage.removeItem(`${STORAGE_PREFIX}${key}`);
  } catch {
    // Nothing to recover: the key is rewritten on the next change.
  }
}

export default {
  readStorage,
  writeStorage,
  removeStorage,
};
