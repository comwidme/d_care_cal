import { describe, expect, it } from 'vitest';
import { parseDateISO } from '@/lib/date/dateUtils';
import { occursOnDate, isMissedSchedule } from '@/lib/schedule/occursOnDate';
import type { CareSchedule } from '@/types/careSchedule';

const baseSchedule = (overrides: Partial<CareSchedule> = {}): CareSchedule => ({
  id: '1',
  title: '구충',
  type: '구충',
  date: '2026-06-20',
  repeat: '없음',
  completed: false,
  ...overrides,
});

describe('occursOnDate', () => {
  it('matches exact date for non-repeating schedule', () => {
    const schedule = baseSchedule();
    expect(occursOnDate(schedule, parseDateISO('2026-06-20'))).toBe(true);
    expect(occursOnDate(schedule, parseDateISO('2026-06-21'))).toBe(false);
  });

  it('matches weekly repeat on same weekday', () => {
    const schedule = baseSchedule({ repeat: '매주' });
    expect(occursOnDate(schedule, parseDateISO('2026-06-27'))).toBe(true);
    expect(occursOnDate(schedule, parseDateISO('2026-06-28'))).toBe(false);
  });

  it('matches monthly repeat on same day of month', () => {
    const schedule = baseSchedule({ repeat: '매월' });
    expect(occursOnDate(schedule, parseDateISO('2026-07-20'))).toBe(true);
    expect(occursOnDate(schedule, parseDateISO('2026-07-21'))).toBe(false);
  });
});

describe('isMissedSchedule', () => {
  it('marks past incomplete schedules as missed', () => {
    const schedule = baseSchedule();
    expect(isMissedSchedule(schedule, parseDateISO('2026-06-26'))).toBe(true);
  });

  it('does not mark completed schedules as missed', () => {
    const schedule = baseSchedule({ completed: true });
    expect(isMissedSchedule(schedule, parseDateISO('2026-06-26'))).toBe(false);
  });

  it('does not mark future schedules as missed', () => {
    const schedule = baseSchedule({ date: '2026-07-01' });
    expect(isMissedSchedule(schedule, parseDateISO('2026-06-26'))).toBe(false);
  });
});
