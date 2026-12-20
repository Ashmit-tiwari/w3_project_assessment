import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { setUnauthorizedHandler } from '../services/apiClient';
import { extractErrorMessage } from '../utils/formatters';

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
  openAuthPrompt: () => {},
  closeAuthPrompt: () => {},
  authPrompt: { open: false, reason: '' },
});

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authPrompt, setAuthPrompt] = useState({ open: false, reason: '' });

  const refreshUser = useCallback(async () => {
    try {
      const me = await authService.getMe();
      setUser(me || null);
      return me || null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setAuthPrompt({
        open: true,
        reason: 'Your session expired. Please sign in to continue.',
      });
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const login = useCallback(
    async (credentials) => {
      const loggedIn = await authService.login(credentials);
      setUser(loggedIn);
      setAuthPrompt({ open: false, reason: '' });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success(`Welcome back, ${loggedIn.username}!`);
      return loggedIn;
    },
    [queryClient]
  );

  const register = useCallback(
    async (payload) => {
      const created = await authService.register(payload);
      setUser(created);
      setAuthPrompt({ open: false, reason: '' });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success(`Account created! Welcome, ${created.username}.`);
      return created;
    },
    [queryClient]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
      setUser(null);
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Signed out successfully.');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Failed to sign out.'));
    }
  }, [queryClient]);

  const openAuthPrompt = useCallback((reason = 'Sign in to join the conversation on 3W Social.') => {
    setAuthPrompt({ open: true, reason });
  }, []);

  const closeAuthPrompt = useCallback(() => {
    setAuthPrompt({ open: false, reason: '' });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
      refreshUser,
      authPrompt,
      openAuthPrompt,
      closeAuthPrompt,
    }),
    [user, isLoading, login, register, logout, refreshUser, authPrompt, openAuthPrompt, closeAuthPrompt]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
