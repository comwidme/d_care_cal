import { STORAGE_KEYS } from '@/constants/storageKeys';
import { readJson, writeJson } from '@/lib/storage/localStorage';
import type { CareSchedule } from '@/types/careSchedule';
import type { DogProfile } from '@/types/dogProfile';

export const getDogProfile = (): DogProfile | null => {
  const data = readJson(STORAGE_KEYS.dogProfile);
  return data as DogProfile | null;
};

export const saveDogProfile = (profile: DogProfile): boolean =>
  writeJson(STORAGE_KEYS.dogProfile, profile);

export const getCareSchedules = (): CareSchedule[] => {
  const data = readJson(STORAGE_KEYS.careSchedules);
  return (data as CareSchedule[] | null) ?? [];
};

export const saveCareSchedules = (schedules: CareSchedule[]): boolean =>
  writeJson(STORAGE_KEYS.careSchedules, schedules);
