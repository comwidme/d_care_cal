import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createDefaultSchedules } from '@/lib/schedule/defaultTemplates';
import {
  getCareSchedules,
  getDogProfile,
  saveCareSchedules,
  saveDogProfile,
} from '@/lib/storage/repositories';
import type { CareSchedule } from '@/types/careSchedule';
import type { DogProfile } from '@/types/dogProfile';

type AppDataContextValue = {
  profile: DogProfile | null;
  schedules: CareSchedule[];
  registerProfile: (profile: DogProfile) => void;
  updateProfile: (profile: DogProfile) => void;
  addSchedule: (schedule: CareSchedule) => void;
  updateSchedule: (schedule: CareSchedule) => void;
  deleteSchedule: (scheduleId: string) => void;
  toggleScheduleComplete: (scheduleId: string) => void;
};

export const AppDataContext = createContext<AppDataContextValue | null>(null);

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<DogProfile | null>(() => getDogProfile());
  const [schedules, setSchedules] = useState<CareSchedule[]>(() =>
    getCareSchedules(),
  );

  const persistSchedules = useCallback((next: CareSchedule[]) => {
    saveCareSchedules(next);
    setSchedules(next);
  }, []);

  const registerProfile = useCallback(
    (nextProfile: DogProfile) => {
      saveDogProfile(nextProfile);
      setProfile(nextProfile);

      if (getCareSchedules().length === 0) {
        const templates = createDefaultSchedules(new Date());
        persistSchedules(templates);
      }
    },
    [persistSchedules],
  );

  const updateProfile = useCallback((nextProfile: DogProfile) => {
    saveDogProfile(nextProfile);
    setProfile(nextProfile);
  }, []);

  const addSchedule = useCallback(
    (schedule: CareSchedule) => {
      persistSchedules([...schedules, schedule]);
    },
    [persistSchedules, schedules],
  );

  const updateSchedule = useCallback(
    (schedule: CareSchedule) => {
      persistSchedules(
        schedules.map((item) => (item.id === schedule.id ? schedule : item)),
      );
    },
    [persistSchedules, schedules],
  );

  const deleteSchedule = useCallback(
    (scheduleId: string) => {
      persistSchedules(schedules.filter((item) => item.id !== scheduleId));
    },
    [persistSchedules, schedules],
  );

  const toggleScheduleComplete = useCallback(
    (scheduleId: string) => {
      persistSchedules(
        schedules.map((item) =>
          item.id === scheduleId
            ? { ...item, completed: !item.completed }
            : item,
        ),
      );
    },
    [persistSchedules, schedules],
  );

  const value = useMemo(
    () => ({
      profile,
      schedules,
      registerProfile,
      updateProfile,
      addSchedule,
      updateSchedule,
      deleteSchedule,
      toggleScheduleComplete,
    }),
    [
      profile,
      schedules,
      registerProfile,
      updateProfile,
      addSchedule,
      updateSchedule,
      deleteSchedule,
      toggleScheduleComplete,
    ],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
};
