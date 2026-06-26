import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppDataProvider } from '@/context/AppDataContext';
import { StartPage } from '@/pages/StartPage';

describe('StartPage', () => {
  it('renders service title and CTA', () => {
    render(
      <AppDataProvider>
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>
      </AppDataProvider>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '우리 강아지 케어 일정',
    );
    expect(screen.getByRole('link', { name: '시작하기' })).toHaveAttribute(
      'href',
      '/profile/register',
    );
  });
});
