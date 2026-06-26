import { formatDateISO, getWeekDays, isSameDay } from '@/lib/date/dateUtils';
import { isMissedSchedule, occursOnDate } from '@/lib/schedule/occursOnDate';
import type { CareSchedule } from '@/types/careSchedule';

export const getTodaySchedules = (
  schedules: readonly CareSchedule[],
  today: Date,
): CareSchedule[] =>
  schedules.filter((schedule) => occursOnDate(schedule, today));

export const getMissedSchedules = (
  schedules: readonly CareSchedule[],
  today: Date,
): CareSchedule[] =>
  schedules.filter((schedule) => isMissedSchedule(schedule, today));

export const getWeekScheduleSummary = (
  schedules: readonly CareSchedule[],
  reference: Date,
): { date: Date; iso: string; count: number }[] =>
  getWeekDays(reference).map((date) => {
    const count = schedules.filter((schedule) =>
      occursOnDate(schedule, date),
    ).length;
    return { date, iso: formatDateISO(date), count };
  });

export const getSchedulesForDate = (
  schedules: readonly CareSchedule[],
  date: Date,
): CareSchedule[] =>
  schedules.filter((schedule) => occursOnDate(schedule, date));

export const hasScheduleOnDate = (
  schedules: readonly CareSchedule[],
  date: Date,
): boolean => getSchedulesForDate(schedules, date).length > 0;

export const isToday = (date: Date, reference: Date): boolean =>
  isSameDay(date, reference);
