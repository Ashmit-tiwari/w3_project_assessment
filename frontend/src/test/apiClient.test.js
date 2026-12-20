import { expect, it } from 'vitest';
import { apiClient } from '../services/apiClient';

function request(data) {
  return apiClient.get('/auth/me', {
    adapter: async (config) => ({ data, config, headers: {}, status: 200, statusText: 'OK' }),
  });
}

it('rejects HTML from an incorrectly configured SPA rewrite', async () => {
  await expect(request('<!doctype html><html></html>')).rejects.toThrow('unexpected response');
});

it('preserves the API envelope and sends cookies', async () => {
  const response = await request({ data: { user: { username: 'member' } } });
  expect(response.config.withCredentials).toBe(true);
  expect(response.data.data.user.username).toBe('member');
});
