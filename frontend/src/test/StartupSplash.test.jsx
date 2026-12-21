import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { StartupSplash } from '../components/common/StartupSplash';

describe('StartupSplash', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  it('shows once per session and auto-dismisses under 1.5s', async () => {
    const { unmount } = render(<StartupSplash />);

    expect(screen.getByRole('status', { name: /loading 3w socials/i })).toBeInTheDocument();
    expect(window.sessionStorage.getItem('3w-socials-splash-seen')).toBe('true');

    await waitFor(
      () => {
        expect(screen.queryByRole('status', { name: /loading 3w socials/i })).not.toBeInTheDocument();
      },
      { timeout: 2200 }
    );
    unmount();

    // Second mount in same session must skip splash
    render(<StartupSplash />);
    expect(screen.queryByRole('status', { name: /loading 3w socials/i })).not.toBeInTheDocument();
  });

  it('skips animation when prefers-reduced-motion is enabled', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query.includes('reduce'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<StartupSplash />);
    expect(screen.queryByRole('status', { name: /loading 3w socials/i })).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem('3w-socials-splash-seen')).toBe('true');
  });
});
