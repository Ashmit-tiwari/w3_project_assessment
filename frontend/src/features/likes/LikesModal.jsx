import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Heart, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserAvatar } from '../../components/common/UserAvatar';
import { ErrorState } from '../../components/feedback/ErrorState';
import { usePostLikesQuery } from '../posts/usePostQueries';

function LikesBody({ postId, open, onClose }) {
  const navigate = useNavigate();
  const { data: users = [], isLoading, isError, refetch } = usePostLikesQuery(postId, open);

  if (isLoading) {
    return (
      <Stack spacing={1.5} sx={{ py: 1 }}>
        {[1, 2, 3].map((i) => (
          <Stack key={i} direction="row" spacing={1.5} alignItems="center">
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="text" width="48%" height={20} />
          </Stack>
        ))}
      </Stack>
    );
  }

  if (isError) {
    return <ErrorState title="Failed to load likes" message="Please try again." onRetry={refetch} />;
  }

  if (!users.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Heart size={28} style={{ opacity: 0.45, marginBottom: 8 }} />
        <Typography variant="body2" color="text.secondary">
          No likes yet. Be the first to like this post!
        </Typography>
      </Box>
    );
  }

  return (
    <List disablePadding>
      {users.map((u) => (
        <ListItemButton
          key={u.id}
          onClick={() => {
            onClose();
            navigate(`/profile/${u.id}`);
          }}
          sx={{ borderRadius: 2.5, mb: 0.5, gap: 1.5 }}
        >
          <UserAvatar username={u.username} src={u.avatarUrl} size={38} />
          <ListItemText
            primary={u.username}
            primaryTypographyProps={{ fontWeight: 600, fontSize: '0.92rem' }}
          />
        </ListItemButton>
      ))}
    </List>
  );
}

export function LikesModal({ postId, open, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const header = (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2.5, py: 1.75, borderBottom: '1px solid', borderColor: 'divider' }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Heart size={18} color="var(--app-liked)" fill="var(--app-liked)" />
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Liked by
        </Typography>
      </Stack>
      <IconButton size="small" onClick={onClose} aria-label="Close likes list">
        <X size={18} />
      </IconButton>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            sx: {
              borderTopLeftRadius: 22,
              borderTopRightRadius: 22,
              maxHeight: '72dvh',
              bgcolor: 'background.paper',
              pb: 'var(--safe-bottom)',
            },
          },
        }}
      >
        <div className="sheet-handle" aria-hidden="true" />
        {header}
        <Box sx={{ p: 2, overflowY: 'auto' }}>
          <LikesBody postId={postId} open={open} onClose={onClose} />
        </Box>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ p: 0 }}>{header}</DialogTitle>
      <DialogContent sx={{ p: 2, maxHeight: 420 }}>
        <LikesBody postId={postId} open={open} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}
