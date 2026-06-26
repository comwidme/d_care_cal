import { describe, expect, it } from 'vitest';
import { parseDateISO } from '@/lib/date/dateUtils';
import { createDefaultSchedules } from '@/lib/schedule/defaultTemplates';
import {
  getMissedSchedules,
  getTodaySchedules,
} from '@/lib/schedule/filters';
import type { CareSchedule } from '@/types/careSchedule';

describe('createDefaultSchedules', () => {
  it('creates four PRD template schedules', () => {
    const base = parseDateISO('2026-06-26');
    const schedules = createDefaultSchedules(base);
    expect(schedules).toHaveLength(4);
    expect(schedules.map((item) => item.title)).toEqual([
      '예방접종',
      '구충',
      '미용',
      '건강검진',
    ]);
    expect(schedules.every((item) => !item.completed)).toBe(true);
  });
});

describe('schedule filters', () => {
  const today = parseDateISO('2026-06-26');
  const schedules: CareSchedule[] = [
    {
      id: '1',
      title: '오늘 일정',
      type: '산책',
      date: '2026-06-26',
      repeat: '없음',
      completed: false,
    },
    {
      id: '2',
      title: '지난 일정',
      type: '구충',
      date: '2026-06-20',
      repeat: '없음',
      completed: false,
    },
  ];

  it('returns today schedules', () => {
    expect(getTodaySchedules(schedules, today)).toHaveLength(1);
    expect(getTodaySchedules(schedules, today)[0]?.title).toBe('오늘 일정');
  });

  it('returns missed schedules', () => {
    expect(getMissedSchedules(schedules, today)).toHaveLength(1);
    expect(getMissedSchedules(schedules, today)[0]?.title).toBe('지난 일정');
  });
});
