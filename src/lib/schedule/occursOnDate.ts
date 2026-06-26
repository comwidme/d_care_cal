import {
  isBeforeDay,
  isSameDay,
  parseDateISO,
  startOfDay,
} from '@/lib/date/dateUtils';
import type { CareSchedule } from '@/types/careSchedule';

export const occursOnDate = (schedule: CareSchedule, target: Date): boolean => {
  const start = startOfDay(parseDateISO(schedule.date));
  const day = startOfDay(target);

  if (schedule.repeat === '없음') {
    return isSameDay(start, day);
  }

  if (isBeforeDay(day, start)) {
    return false;
  }

  if (schedule.repeat === '매주') {
    return start.getDay() === day.getDay();
  }

  return start.getDate() === day.getDate();
};

export const isMissedSchedule = (
  schedule: CareSchedule,
  today: Date,
): boolean => {
  if (schedule.completed) {
    return false;
  }

  const start = startOfDay(parseDateISO(schedule.date));
  const todayStart = startOfDay(today);

  if (schedule.repeat === '없음') {
    return isBeforeDay(start, todayStart);
  }

  return isBeforeDay(start, todayStart);
};
