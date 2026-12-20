import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import { ROUTES } from '../config/constants';
import FeedPage from '../pages/FeedPage';

// Lazy load non-critical routes to optimize initial bundle
const SearchPage = lazy(() => import('../pages/SearchPage'));
const MyPostsPage = lazy(() => import('../pages/MyPostsPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const SettingsPage = lazy(() => import('../pages/SettingsPage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const SignupPage = lazy(() => import('../pages/SignupPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function RouteLoader() {
  return (
    <Box
      sx={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <Box
        component="img"
        src="/logo-3w-socials.png"
        alt="3W Socials loading"
        width={48}
        height={48}
        sx={{ borderRadius: '14px', objectFit: 'cover', boxShadow: '0 6px 20px rgba(22, 131, 232, 0.25)' }}
      />
      <CircularProgress size={26} />
    </Box>
  );
}

export function AppRouter() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path={ROUTES.home} element={<FeedPage />} />
        <Route path={ROUTES.search} element={<SearchPage />} />
        <Route path={ROUTES.myPosts} element={<MyPostsPage />} />
        <Route path={ROUTES.profile} element={<ProfilePage />} />
        <Route path={ROUTES.userProfile} element={<ProfilePage />} />
        <Route path={ROUTES.settings} element={<SettingsPage />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.signup} element={<SignupPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
