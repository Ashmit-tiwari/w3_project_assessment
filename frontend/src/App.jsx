import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import { StartupSplash } from './components/common/StartupSplash';
import { AuthPromptDialog } from './components/feedback/AuthPromptDialog';
import { GuidedTour } from './features/tour/GuidedTour';
import { TourProvider } from './features/tour/TourContext';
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
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <AppThemeProvider>
          <BrowserRouter>
            <AuthProvider>
              <TourProvider>
                <AppRouter />
                <AuthPromptDialog />
                <GuidedTour />
                <ThemedToaster />
                <StartupSplash />
              </TourProvider>
            </AuthProvider>
          </BrowserRouter>
        </AppThemeProvider>
      </QueryClientProvider>
    </MotionConfig>
  );
}
