import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { AppDataProvider } from '@/context/AppDataContext';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { ProfileRegisterPage } from '@/pages/ProfileRegisterPage';

const renderWithProviders = () =>
  render(
    <AppDataProvider>
      <MemoryRouter>
        <ProfileRegisterPage />
      </MemoryRouter>
    </AppDataProvider>,
  );

describe('ProfileRegisterPage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('crypto', {
      randomUUID: vi.fn(() => 'test-uuid-1'),
    });
  });

  it('disables submit until required fields are filled', () => {
    renderWithProviders();

    const submit = screen.getByRole('button', { name: '프로필 저장하기' });
    expect(submit).toBeDisabled();

    fireEvent.change(screen.getByPlaceholderText('아이의 이름'), {
      target: { value: '콩이' },
    });
    const dateInput = document.querySelector('input[type="date"]');
    expect(dateInput).not.toBeNull();
    fireEvent.change(dateInput as HTMLInputElement, {
      target: { value: '2022-03-15' },
    });

    expect(submit).toBeEnabled();
  });

  it('saves profile and default schedules on submit', () => {
    renderWithProviders();

    fireEvent.change(screen.getByPlaceholderText('아이의 이름'), {
      target: { value: '콩이' },
    });
    const dateInput = document.querySelector('input[type="date"]');
    expect(dateInput).not.toBeNull();
    fireEvent.change(dateInput as HTMLInputElement, {
      target: { value: '2022-03-15' },
    });
    fireEvent.click(screen.getByRole('button', { name: '프로필 저장하기' }));

    const savedProfile = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.dogProfile) ?? 'null',
    ) as { name: string };
    const savedSchedules = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.careSchedules) ?? '[]',
    ) as unknown[];

    expect(savedProfile.name).toBe('콩이');
    expect(savedSchedules).toHaveLength(4);
  });
});
