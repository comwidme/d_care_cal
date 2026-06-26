import type { RepeatOption, ScheduleType } from '@/constants/schedule';

export type CareSchedule = {
  id: string;
  title: string;
  type: ScheduleType;
  date: string;
  repeat: RepeatOption;
  memo?: string;
  completed: boolean;
};

export const isCareScheduleSavable = (
  schedule: Partial<CareSchedule>,
): schedule is Pick<CareSchedule, 'title' | 'date'> &
  Partial<Omit<CareSchedule, 'title' | 'date'>> =>
  Boolean(schedule.title?.trim() && schedule.date?.trim());
