import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const GUEST_MODE_KEY = 'humrah.auth.guest-mode';

const memoryStore = new Map<string, string>();

const isWeb = Platform.OS === 'web';

export const getGuestMode = async (): Promise<boolean> => {
  try {
    const value = isWeb
      ? memoryStore.get(GUEST_MODE_KEY)
      : await SecureStore.getItemAsync(GUEST_MODE_KEY);

    return value === 'true';
  } catch {
    return false;
  }
};

export const setGuestMode = async (value: boolean): Promise<void> => {
  const storedValue = value ? 'true' : 'false';

  try {
    if (isWeb) {
      memoryStore.set(GUEST_MODE_KEY, storedValue);
      return;
    }

    await SecureStore.setItemAsync(GUEST_MODE_KEY, storedValue);
  } catch {
    // Guest mode persistence is best-effort; in-memory navigation still works.
  }
};
