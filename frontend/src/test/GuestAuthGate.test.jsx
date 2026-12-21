import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GuestAuthGate } from '../features/auth/GuestAuthGate';
import { AppThemeProvider } from '../providers/ThemeContext';

vi.mock('../providers/AuthContext', () => ({
  useAuth: vi.fn(),
}));

import { useAuth } from '../providers/AuthContext';

describe('GuestAuthGate', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.style.overflow = '';
  });

  it('reveals login/signup gate after brief glimpse for signed-out visitors', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, isLoading: false });

    render(
      <AppThemeProvider>
        <MemoryRouter>
          <GuestAuthGate />
        </MemoryRouter>
      </AppThemeProvider>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
  });

  it('does not block authenticated users', () => {
    useAuth.mockReturnValue({ isAuthenticated: true, isLoading: false });

    render(
      <AppThemeProvider>
        <MemoryRouter>
          <GuestAuthGate />
        </MemoryRouter>
      </AppThemeProvider>
    );

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
