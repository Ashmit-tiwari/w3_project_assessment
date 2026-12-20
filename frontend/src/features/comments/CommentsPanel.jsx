import { useState } from 'react';
import {
  Box,
  CircularProgress,
  Drawer,
  IconButton,
  InputBase,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { MessageCircle, Send, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserAvatar } from '../../components/common/UserAvatar';
import { ErrorState } from '../../components/feedback/ErrorState';
import { APP_CONFIG } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { formatRelativeTime } from '../../utils/formatters';
import { useCommentsQuery, useCreateCommentMutation } from '../posts/usePostQueries';

function CommentsContent({ postId, open, onCloseDrawer }) {
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthPrompt } = useAuth();
  const [text, setText] = useState('');

  const { data: comments = [], isLoading, isError, refetch } = useCommentsQuery(postId, open);
  const createMutation = useCreateCommentMutation(postId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openAuthPrompt('Log in to leave a comment.');
      return;
    }
    const trimmed = text.trim();
    if (!trimmed || createMutation.isPending) return;

    try {
      await createMutation.mutateAsync(trimmed);
      setText('');
    } catch {
      // Draft text intentionally preserved on failure so user can retry
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <Box sx={{ flex: 1, overflowY: 'auto', px: 2, py: 1.5 }}>
        {isLoading ? (
          <Stack spacing={2}>
            {[1, 2].map((i) => (
              <Stack key={i} direction="row" spacing={1.25}>
                <Skeleton variant="circular" width={34} height={34} />
                <Box sx={{ flex: 1 }}>
                  <Skeleton variant="text" width="35%" height={18} />
                  <Skeleton variant="text" width="80%" height={16} />
                </Box>
              </Stack>
            ))}
          </Stack>
        ) : isError ? (
          <ErrorState
            title="Could not load comments"
            message="Please check your connection and try again."
            onRetry={refetch}
          />
        ) : comments.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <MessageCircle size={26} style={{ opacity: 0.4, marginBottom: 6 }} />
            <Typography variant="body2" color="text.secondary">
              No comments yet. Start the conversation!
            </Typography>
          </Box>
        ) : (
          <Stack spacing={1.75}>
            {comments.map((comment) => (
              <Stack key={comment.id} direction="row" spacing={1.25} alignItems="flex-start">
                <UserAvatar
                  userId={comment.author?.id}
                  username={comment.author?.username}
                  src={comment.author?.avatarUrl}
                  size={34}
                  onClick={() => {
                    onCloseDrawer?.();
                    if (comment.author?.id) navigate(`/profile/${comment.author.id}`);
                  }}
                />
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    bgcolor: 'action.hover',
                    borderRadius: 3,
                    px: 1.5,
                    py: 1,
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="baseline" sx={{ mb: 0.25 }}>
                    <Typography
                      variant="caption"
                      onClick={() => {
                        onCloseDrawer?.();
                        if (comment.author?.id) navigate(`/profile/${comment.author.id}`);
                      }}
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      {comment.author?.username}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                      {formatRelativeTime(comment.createdAt)}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" className="post-text-content" sx={{ color: 'text.primary' }}>
                    {comment.text}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        )}
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          p: 1.5,
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <UserAvatar
          userId={isAuthenticated ? user.id : null}
          username={isAuthenticated ? user.username : 'Guest'}
          src={isAuthenticated ? user.avatarUrl : null}
          isGuest={!isAuthenticated}
          size={32}
        />
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            bgcolor: 'action.hover',
            borderRadius: 999,
            px: 1.75,
            py: 0.5,
            border: '1px solid',
            borderColor: 'divider',
            '&:focus-within': { borderColor: 'primary.main' },
          }}
        >
          <InputBase
            fullWidth
            multiline
            maxRows={3}
            placeholder={isAuthenticated ? 'Write a comment...' : 'Log in to comment...'}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, APP_CONFIG.maxCommentLength))}
            onFocus={() => {
              if (!isAuthenticated) openAuthPrompt('Log in to leave a comment.');
            }}
            inputProps={{ 'aria-label': 'Write a comment' }}
            sx={{ fontSize: '0.88rem', color: 'text.primary' }}
          />
        </Box>
        <IconButton
          type="submit"
          color="primary"
          disabled={!text.trim() || createMutation.isPending}
          aria-label="Send comment"
          sx={{
            bgcolor: text.trim() ? 'primary.main' : 'transparent',
            color: text.trim() ? '#FFFFFF' : 'text.disabled',
            width: 36,
            height: 36,
            '&:hover': { bgcolor: text.trim() ? 'primary.dark' : 'action.hover' },
          }}
        >
          {createMutation.isPending ? <CircularProgress size={16} color="inherit" /> : <Send size={16} />}
        </IconButton>
      </Box>
    </Box>
  );
}

export function CommentsPanel({ postId, open, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!open) return null;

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
              height: '76dvh',
              maxHeight: '76dvh',
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'background.paper',
              pb: 'var(--safe-bottom)',
            },
          },
        }}
      >
        <div className="sheet-handle" aria-hidden="true" />
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.25,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Comments
          </Typography>
          <IconButton size="small" onClick={onClose} aria-label="Close comments">
            <X size={18} />
          </IconButton>
        </Box>
        <CommentsContent postId={postId} open={open} onCloseDrawer={onClose} />
      </Drawer>
    );
  }

  return (
    <Box
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        maxHeight: 380,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CommentsContent postId={postId} open={open} />
    </Box>
  );
}
