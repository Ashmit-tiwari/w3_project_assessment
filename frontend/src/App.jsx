import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import { AuthPromptDialog } from './components/feedback/AuthPromptDialog';
import { AuthProvider } from './providers/AuthContext';
import { AppThemeProvider, useAppTheme } from './providers/ThemeContext';
import { AppRouter } from './routes/AppRouter';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ThemedToaster() {
  const { isDark } = useAppTheme();
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3200,
        style: {
          background: isDark ? '#1C2335' : '#FFFFFF',
          color: isDark ? '#FFFFFF' : '#0F172A',
          border: `1px solid ${isDark ? '#252D40' : '#E2E8F0'}`,
          borderRadius: '12px',
          fontSize: '0.88rem',
          fontWeight: 600,
        },
      }}
    />
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppThemeProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppRouter />
            <AuthPromptDialog />
            <ThemedToaster />
          </AuthProvider>
        </BrowserRouter>
      </AppThemeProvider>
    </QueryClientProvider>
  );
}
