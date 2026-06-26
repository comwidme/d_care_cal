import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { AppDataProvider } from '@/context/AppDataContext';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { HomePage } from '@/pages/HomePage';
import type { CareSchedule } from '@/types/careSchedule';
import type { DogProfile } from '@/types/dogProfile';

const profile: DogProfile = {
  name: '콩이',
  birthDate: '2022-01-01',
  breed: '말티즈',
};

const schedules: CareSchedule[] = [
  {
    id: 'today-1',
    title: '산책',
    type: '산책',
    date: '2026-06-26',
    repeat: '없음',
    completed: false,
  },
  {
    id: 'missed-1',
    title: '구충',
    type: '구충',
    date: '2026-06-20',
    repeat: '없음',
    completed: false,
  },
];

describe('HomePage', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 26));
    localStorage.setItem(STORAGE_KEYS.dogProfile, JSON.stringify(profile));
    localStorage.setItem(STORAGE_KEYS.careSchedules, JSON.stringify(schedules));
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it('shows dog summary, today tasks, and missed schedules', () => {
    render(
      <AppDataProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </AppDataProvider>,
    );

    expect(screen.getByText('콩이')).toBeInTheDocument();
    expect(screen.getByText('오늘 할 일')).toBeInTheDocument();
    expect(screen.getByText('산책')).toBeInTheDocument();
    expect(screen.getByText('놓친 일정')).toBeInTheDocument();
    expect(screen.getAllByText('구충').length).toBeGreaterThan(0);
  });
});
