import { Box, Typography } from '@mui/material';
import { Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../../config/constants';

export function BrandLogo({ compact = false, showTagline = false }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
      <Box
        sx={{
          width: compact ? 32 : 38,
          height: compact ? 32 : 38,
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #2563EB 0%, #1683E8 100%)',
          display: 'grid',
          placeItems: 'center',
          color: '#FFFFFF',
          flexShrink: 0,
          boxShadow: '0 4px 14px rgba(22, 131, 232, 0.32)',
        }}
      >
        <Sparkles size={compact ? 17 : 20} strokeWidth={2.2} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant={compact ? 'subtitle1' : 'h6'}
          sx={{
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: 'text.primary',
            whiteSpace: 'nowrap',
          }}
        >
          {APP_CONFIG.name}
        </Typography>
        {showTagline && (
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.2, mt: 0.25 }}
          >
            {APP_CONFIG.tagline}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
