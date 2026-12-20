import { Box, Button, Paper, Typography } from '@mui/material';
import { AlertCircle, RefreshCw } from 'lucide-react';

export function ErrorState({
  title = 'Unable to load content',
  message = 'Something went wrong while fetching data. Please try again.',
  onRetry,
}) {
  return (
    <Paper
      sx={{
        p: { xs: 3, sm: 4 },
        textAlign: 'center',
        borderRadius: '16px',
        borderColor: 'rgba(239, 68, 68, 0.35)',
        bgcolor: 'background.paper',
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          mx: 'auto',
          mb: 1.5,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'rgba(239, 68, 68, 0.12)',
          color: 'error.main',
        }}
      >
        <AlertCircle size={24} />
      </Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 380, mx: 'auto', mb: onRetry ? 2 : 0 }}>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="outlined" startIcon={<RefreshCw size={16} />} onClick={onRetry}>
          Try again
        </Button>
      )}
    </Paper>
  );
}
