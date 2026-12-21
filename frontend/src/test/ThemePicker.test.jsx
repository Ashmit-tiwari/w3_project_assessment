import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemePicker } from '../components/common/ThemePicker';
import { AppThemeProvider } from '../providers/ThemeContext';

describe('ThemePicker', () => {
  it('opens 6 palettes, switches palette, persists to localStorage, and resets to default', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();

    render(
      <AppThemeProvider>
        <ThemePicker />
      </AppThemeProvider>
    );

    await user.click(screen.getByRole('button', { name: /customize color theme/i }));

    for (const name of ['Graphite', 'Lagoon', 'Apricot', 'Periwinkle', 'Ocean', 'Rose']) {
      expect(await screen.findByRole('radio', { name: new RegExp(name, 'i') })).toBeInTheDocument();
    }

    await user.click(screen.getByRole('radio', { name: /lagoon/i }));
    expect(document.documentElement.getAttribute('data-palette')).toBe('lagoon');
    expect(window.localStorage.getItem('3w-social-palette')).toBe('lagoon');

    await user.click(screen.getByRole('button', { name: /reset to default/i }));
    expect(document.documentElement.getAttribute('data-palette')).toBe('graphite');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
