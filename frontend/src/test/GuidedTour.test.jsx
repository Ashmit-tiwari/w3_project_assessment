import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { GuidedTour } from '../features/tour/GuidedTour';
import { TourProvider, useTour } from '../features/tour/TourContext';
import { AppThemeProvider } from '../providers/ThemeContext';

function TourLauncher() {
  const { startTour } = useTour();
  return (
    <button type="button" onClick={startTour}>
      Launch Tour
    </button>
  );
}

describe('GuidedTour', () => {
  it('walks through tour steps and persists seen state on finish', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();

    render(
      <AppThemeProvider>
        <TourProvider>
          <TourLauncher />
          <GuidedTour />
        </TourProvider>
      </AppThemeProvider>
    );

    await user.click(screen.getByRole('button', { name: /launch tour/i }));
    expect(await screen.findByText(/Welcome to 3W Social/i)).toBeInTheDocument();

    // Advance through all 5 steps
    for (let i = 0; i < 4; i += 1) {
      await user.click(screen.getByRole('button', { name: /^next$/i }));
    }

    expect(await screen.findByText(/Seamless Navigation/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^finish$/i }));

    expect(window.localStorage.getItem('3w-social-tour-seen')).toBe('true');
  });
});
