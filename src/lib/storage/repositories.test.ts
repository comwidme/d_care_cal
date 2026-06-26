import { describe, expect, it } from 'vitest';
import { SCHEDULE_TYPES, REPEAT_OPTIONS } from '@/constants/schedule';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { isDogProfileComplete } from '@/types/dogProfile';
import { isCareScheduleSavable } from '@/types/careSchedule';

describe('storage keys', () => {
  it('uses PRD-defined LocalStorage key names', () => {
    expect(STORAGE_KEYS.dogProfile).toBe('dogProfile');
    expect(STORAGE_KEYS.careSchedules).toBe('careSchedules');
  });
});

describe('schedule constants', () => {
  it('defines all PRD schedule types', () => {
    expect(SCHEDULE_TYPES).toEqual([
      '예방접종',
      '구충',
      '미용',
      '병원',
      '약',
      '산책',
      '기타',
    ]);
  });

  it('defines repeat options', () => {
    expect(REPEAT_OPTIONS).toEqual(['없음', '매주', '매월']);
  });
});

describe('validation helpers', () => {
  it('requires name and birthDate for dog profile', () => {
    expect(isDogProfileComplete({ name: '콩이', birthDate: '2022-01-01' })).toBe(
      true,
    );
    expect(isDogProfileComplete({ name: '', birthDate: '2022-01-01' })).toBe(
      false,
    );
    expect(isDogProfileComplete({ name: '콩이', birthDate: '' })).toBe(false);
  });

  it('requires title and date for care schedule', () => {
    expect(
      isCareScheduleSavable({ title: '구충', date: '2026-06-26' }),
    ).toBe(true);
    expect(isCareScheduleSavable({ title: '', date: '2026-06-26' })).toBe(
      false,
    );
    expect(isCareScheduleSavable({ title: '구충', date: '' })).toBe(false);
  });
});
