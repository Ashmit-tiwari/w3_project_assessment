import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppThemeProvider, useAppTheme } from '../providers/ThemeContext';

function ThemeProbe() {
  const { mode, toggleTheme } = useAppTheme();
  return (
    <div>
      <span data-testid="mode">{mode}</span>
      <button type="button" onClick={toggleTheme}>
        Toggle
      </button>
    </div>
  );
}

describe('AppThemeProvider', () => {
  it('defaults to dark theme and persists toggle to localStorage', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();

    render(
      <AppThemeProvider>
        <ThemeProbe />
      </AppThemeProvider>
    );

    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /toggle/i }));

    expect(screen.getByTestId('mode')).toHaveTextContent('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('3w-social-theme')).toBe('light');
  });
});
