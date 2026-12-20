import { useEffect } from 'react';
import { Box, Dialog, IconButton } from '@mui/material';
import { X } from 'lucide-react';

export function ImageViewerModal({ open, src, alt = 'Post image', onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      aria-label="Full screen image viewer"
      slotProps={{
        backdrop: { sx: { bgcolor: 'rgba(6, 9, 16, 0.92)' } },
        paper: {
          sx: {
            bgcolor: 'transparent',
            border: 'none',
            boxShadow: 'none',
            m: 1,
            overflow: 'visible',
          },
        },
      }}
    >
      <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <IconButton
          onClick={onClose}
          aria-label="Close image preview"
          sx={{
            position: 'fixed',
            top: 16,
            right: 16,
            bgcolor: 'rgba(21, 27, 43, 0.85)',
            color: '#FFFFFF',
            border: '1px solid rgba(255,255,255,0.2)',
            '&:hover': { bgcolor: 'rgba(37, 99, 235, 0.9)' },
            zIndex: 10,
          }}
        >
          <X size={20} />
        </IconButton>
        {src && (
          <Box
            component="img"
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            sx={{
              maxWidth: '94vw',
              maxHeight: '88vh',
              objectFit: 'contain',
              borderRadius: 3,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.65)',
            }}
          />
        )}
      </Box>
    </Dialog>
  );
}
