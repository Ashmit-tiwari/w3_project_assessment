import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../../config/constants';
import { AuthLayout } from '../features/auth/AuthLayout';
import { loginSchema } from '../features/auth/authSchemas';
import { useAuth } from '../providers/AuthContext';
import { extractErrorMessage } from '../utils/formatters';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await login(values);
      navigate(ROUTES.home, { replace: true });
    } catch (error) {
      setServerError(extractErrorMessage(error, 'Invalid email or password.'));
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to share posts, like, and comment with the community."
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={2}>
          {serverError && (
            <Alert severity="error" sx={{ borderRadius: 3 }}>
              {serverError}
            </Alert>
          )}

          {APP_CONFIG.useMocks && (
            <Alert severity="info" sx={{ borderRadius: 3, fontSize: '0.8rem' }}>
              Demo login: <strong>aarav@example.com</strong> / <strong>Password@123</strong>
            </Alert>
          )}

          <TextField
            label="Email address"
            type="email"
            autoComplete="email"
            fullWidth
            {...register('email')}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            fullWidth
            {...register('password')}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isSubmitting}
            sx={{ py: 1.25, mt: 0.5 }}
          >
            {isSubmitting ? <CircularProgress size={22} color="inherit" /> : 'Log in'}
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 3 }}>
          Don&apos;t have an account?{' '}
          <Link component={RouterLink} to={ROUTES.signup} underline="hover" sx={{ fontWeight: 700 }}>
            Sign up
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
