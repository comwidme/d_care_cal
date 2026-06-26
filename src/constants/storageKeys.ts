export const STORAGE_KEYS = {
  dogProfile: 'dogProfile',
  careSchedules: 'careSchedules',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
