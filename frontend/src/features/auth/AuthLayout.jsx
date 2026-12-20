import { Box, Container, IconButton, Paper, Tooltip, Typography } from '@mui/material';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAppTheme } from '../../providers/ThemeContext';
import { BrandLogo } from '../../components/common/BrandLogo';

export function AuthLayout({ title, subtitle, children }) {
  const { isDark, toggleTheme } = useAppTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, sm: 4 },
          py: 2,
        }}
      >
        <Box
          component={RouterLink}
          to={ROUTES.home}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            color: 'text.secondary',
            fontSize: '0.88rem',
            fontWeight: 600,
            '&:hover': { color: 'primary.main' },
          }}
        >
          <ArrowLeft size={16} />
          Back to feed
        </Box>

        <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
          <IconButton
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            sx={{ color: isDark ? 'warning.main' : 'primary.main' }}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </IconButton>
        </Tooltip>
      </Box>

      <Container
        maxWidth="xs"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 3, sm: 6 },
        }}
      >
        <Paper
          sx={{
            width: '100%',
            p: { xs: 3, sm: 4 },
            borderRadius: '18px',
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <BrandLogo />
            </Box>
            <Typography variant="h5" component="h1" sx={{ fontWeight: 800, mb: 0.5 }}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          </Box>
          {children}
        </Paper>
      </Container>
    </Box>
  );
}
