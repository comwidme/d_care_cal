import type { StorageKey } from '@/constants/storageKeys';

const readRaw = (key: StorageKey): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeRaw = (key: StorageKey, value: string): boolean => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

export const readJson = (key: StorageKey): unknown => {
  const raw = readRaw(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
};

export const writeJson = (key: StorageKey, value: unknown): boolean =>
  writeRaw(key, JSON.stringify(value));

export const removeItem = (key: StorageKey): void => {
  try {
    localStorage.removeItem(key);
  } catch {
    // noop — storage unavailable
  }
};
