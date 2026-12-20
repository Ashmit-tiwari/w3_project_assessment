import { Box, Button, Paper, Typography } from '@mui/material';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/constants';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        p: 3,
        bgcolor: 'background.default',
      }}
    >
      <Paper sx={{ p: 4, borderRadius: 4, textAlign: 'center', maxWidth: 420 }}>
        <Typography variant="h2" sx={{ fontWeight: 800, color: 'primary.main', mb: 1 }}>
          404
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
          Page not found
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Typography>
        <Button variant="contained" startIcon={<Home size={16} />} onClick={() => navigate(ROUTES.home)}>
          Back to Feed
        </Button>
      </Paper>
    </Box>
  );
}
