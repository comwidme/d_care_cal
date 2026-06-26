import { describe, expect, it } from 'vitest';
import {
  addDays,
  formatDateISO,
  getWeekDays,
  isSameDay,
  parseDateISO,
} from '@/lib/date/dateUtils';

describe('dateUtils', () => {
  it('formats and parses ISO dates', () => {
    const date = new Date(2026, 5, 26);
    expect(formatDateISO(date)).toBe('2026-06-26');
    expect(isSameDay(parseDateISO('2026-06-26'), date)).toBe(true);
  });

  it('returns seven week days starting monday', () => {
    const wednesday = new Date(2026, 5, 25);
    const week = getWeekDays(wednesday);
    expect(week).toHaveLength(7);
    expect(week[0].getDay()).toBe(1);
    expect(week[6].getDay()).toBe(0);
  });

  it('adds days correctly', () => {
    const base = parseDateISO('2026-06-26');
    expect(formatDateISO(addDays(base, 7))).toBe('2026-07-03');
  });
});
