import { useEffect, useState } from 'react';
import { Avatar } from '@mui/material';
import { User } from 'lucide-react';
import { getAvatarColor, getInitials } from '../../utils/formatters';
import { readLocalProfileMeta, subscribeProfileMeta } from '../../utils/profileAvatarStore';

export function UserAvatar({
  userId = null,
  username = 'User',
  src = null,
  size = 40,
  isGuest = false,
  sx = {},
  onClick,
}) {
  const [localAvatar, setLocalAvatar] = useState(() =>
    userId ? readLocalProfileMeta(userId).avatarDataUrl || null : null
  );

  useEffect(() => {
    if (!userId) {
      setLocalAvatar(null);
      return undefined;
    }
    setLocalAvatar(readLocalProfileMeta(userId).avatarDataUrl || null);
    return subscribeProfileMeta((detail) => {
      if (detail?.userId === userId) {
        setLocalAvatar(detail.meta?.avatarDataUrl || null);
      }
    });
  }, [userId]);

  const effectiveSrc = isGuest ? undefined : src || localAvatar || undefined;
  const bg = isGuest ? 'rgba(148, 163, 184, 0.16)' : getAvatarColor(username);

  return (
    <Avatar
      src={effectiveSrc}
      alt={isGuest ? 'Guest user' : username}
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        fontSize: Math.max(11, Math.round(size * 0.36)),
        fontWeight: 700,
        bgcolor: effectiveSrc ? 'transparent' : bg,
        color: isGuest ? 'text.secondary' : '#FFFFFF',
        cursor: onClick ? 'pointer' : 'inherit',
        border: '1px solid',
        borderColor: isGuest ? 'divider' : 'rgba(255, 255, 255, 0.12)',
        flexShrink: 0,
        ...sx,
      }}
    >
      {isGuest ? <User size={Math.round(size * 0.5)} strokeWidth={2} /> : getInitials(username)}
    </Avatar>
  );
}
