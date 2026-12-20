import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { BrandLogo } from '../common/BrandLogo';

export function AuthPromptDialog() {
  const { authPrompt, closeAuthPrompt } = useAuth();
  const navigate = useNavigate();

  const handleGo = (path) => {
    closeAuthPrompt();
    navigate(path);
  };

  return (
    <Dialog
      open={authPrompt.open}
      onClose={closeAuthPrompt}
      maxWidth="xs"
      fullWidth
      aria-labelledby="auth-prompt-title"
    >
      <DialogTitle id="auth-prompt-title" sx={{ pb: 1, pt: 3, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5 }}>
          <BrandLogo compact />
        </Box>
        <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
          Join the conversation
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ textAlign: 'center', px: 3 }}>
        <Typography variant="body2" color="text.secondary">
          {authPrompt.reason || 'Sign in to create posts, like, and comment on 3W Social.'}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, pt: 1, flexDirection: 'column', gap: 1 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<LogIn size={18} />}
          onClick={() => handleGo(ROUTES.login)}
        >
          Log in
        </Button>
        <Button
          fullWidth
          variant="outlined"
          size="large"
          startIcon={<UserPlus size={18} />}
          onClick={() => handleGo(ROUTES.signup)}
          sx={{ ml: '0 !important' }}
        >
          Create account
        </Button>
      </DialogActions>
    </Dialog>
  );
}
