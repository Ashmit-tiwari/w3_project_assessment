import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { CreatePostCard } from '../features/posts/CreatePostCard';
import { AuthProvider } from '../providers/AuthContext';
import { AppThemeProvider } from '../providers/ThemeContext';

// Component validation tests must never contact a live auth server.
vi.mock('../services/authService', () => ({
  authService: { getMe: async () => null },
}));

function renderComposer() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <AppThemeProvider>
        <MemoryRouter>
          <AuthProvider>
            <CreatePostCard />
          </AuthProvider>
        </MemoryRouter>
      </AppThemeProvider>
    </QueryClientProvider>
  );
}

describe('CreatePostCard', () => {
  it('disables submit when empty or whitespace-only and enables with text', async () => {
    const user = userEvent.setup();
    renderComposer();

    const postBtn = screen.getByRole('button', { name: /^post$/i });
    expect(postBtn).toBeDisabled();

    const textarea = screen.getByPlaceholderText(/what's on your mind/i);
    await user.type(textarea, '   ');
    expect(postBtn).toBeDisabled();

    await user.clear(textarea);
    await user.type(textarea, 'Hello 3W Social!');
    expect(postBtn).toBeEnabled();
  });
});
