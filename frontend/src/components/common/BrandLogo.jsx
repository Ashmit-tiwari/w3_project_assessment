import { Box, Typography } from '@mui/material';
import { APP_CONFIG } from '../../config/constants';

export function BrandLogo({ compact = false, showTagline = false }) {
  const size = compact ? 34 : 42;

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
      <Box
        component="img"
        src="/logo-3w-socials.png"
        alt={`${APP_CONFIG.name} logo`}
        width={size}
        height={size}
        sx={{
          width: size,
          height: size,
          borderRadius: compact ? '10px' : '12px',
          objectFit: 'cover',
          flexShrink: 0,
          display: 'block',
          boxShadow: '0 4px 16px rgba(22, 131, 232, 0.28)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      />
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
