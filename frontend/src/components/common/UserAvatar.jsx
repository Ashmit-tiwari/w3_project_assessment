import { Avatar } from '@mui/material';
import { getAvatarColor, getInitials } from '../../utils/formatters';

export function UserAvatar({ username = 'User', src = null, size = 40, sx = {}, onClick }) {
  const bg = getAvatarColor(username);
  return (
    <Avatar
      src={src || undefined}
      alt={username}
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.36)),
        fontWeight: 700,
        bgcolor: src ? 'transparent' : bg,
        color: '#FFFFFF',
        cursor: onClick ? 'pointer' : 'inherit',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        flexShrink: 0,
        ...sx,
      }}
    >
      {getInitials(username)}
    </Avatar>
  );
}
