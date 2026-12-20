import { useEffect, useState } from 'react';
import {
  Box,
  CircularProgress,
  Divider,
  IconButton,
  InputBase,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { MessageCircle, Send, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserAvatar } from '../../components/common/UserAvatar';
import { ErrorState } from '../../components/feedback/ErrorState';
import { APP_CONFIG } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { useAppTheme } from '../../providers/ThemeContext';
import { formatCount, formatRelativeTime } from '../../utils/formatters';
import { useCommentsQuery, useCreateCommentMutation } from '../posts/usePostQueries';

/**
 * Right-side interactive desktop comments panel aligned with the main feed.
 * Uses the existing React Query comment hooks — never modifies API contracts.
 */
export function DesktopCommentsPanel({ post, onClose }) {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthPrompt } = useAuth();
  const { isDark } = useAppTheme();
  const [drafts, setDrafts] = useState({});

  const postId = post?.id || null;
  const text = (postId && drafts[postId]) || '';

  const setTextForPost = (value) => {
    if (!postId) return;
    setDrafts((prev) => ({ ...prev, [postId]: value.slice(0, APP_CONFIG.maxCommentLength) }));
  };

  const { data: comments = [], isLoading, isError, refetch } = useCommentsQuery(postId, Boolean(postId));
  const createMutation = useCreateCommentMutation(postId);

  useEffect(() => {
    // Keep scroll crisp inside the panel when switching posts
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openAuthPrompt('Log in to write a comment.');
      return;
    }
    const trimmed = text.trim();
    if (!trimmed || !postId || createMutation.isPending) return;

    try {
      await createMutation.mutateAsync(trimmed);
      setDrafts((prev) => ({ ...prev, [postId]: '' }));
    } catch {
      // Preserve unsent draft on API error
    }
  };

  if (!postId) return null;

  const displayCount = typeof post?.commentsCount === 'number' ? post.commentsCount : comments.length;

  return (
    <Box
      component="aside"
      aria-label="Comments panel"
      sx={{
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        position: 'sticky',
        top: 68,
        pt: 2.5,
        pb: 2,
        height: 'calc(100dvh - 68px)',
        minHeight: 420,
      }}
    >
      <Paper
        sx={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '16px',
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 2.25,
            py: 1.75,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid',
            borderColor: isDark ? '#202C3E' : '#E6ECF4',
            flexShrink: 0,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="baseline">
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.15rem' }}>
              Comments
            </Typography>
            <Typography variant="body2" color="text.secondary" className="tabular-nums">
              {formatCount(displayCount)}
            </Typography>
          </Stack>
          <IconButton
            size="small"
            onClick={onClose}
            aria-label="Close comments panel"
            sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
          >
            <X size={19} />
          </IconButton>
        </Box>

        {/* Context strip */}
        {post?.author?.username && (
          <Box
            sx={{
              px: 2.25,
              py: 1,
              bgcolor: isDark ? 'rgba(28, 39, 57, 0.45)' : '#F8FAFC',
              borderBottom: '1px solid',
              borderColor: isDark ? '#202C3E' : '#E6ECF4',
              flexShrink: 0,
            }}
          >
            <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
              Replying to <Box component="strong" sx={{ color: 'text.primary' }}>{post.author.username}</Box>
              {post.text ? ` · "${post.text.slice(0, 48)}${post.text.length > 48 ? '...' : ''}"` : ''}
            </Typography>
          </Box>
        )}

        {/* Scrollable comments list */}
        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 2.25, py: 2 }}>
          {isLoading ? (
            <Stack spacing={2.25}>
              {[1, 2, 3].map((i) => (
                <Stack key={i} direction="row" spacing={1.5}>
                  <Skeleton variant="circular" width={36} height={36} />
                  <Box sx={{ flex: 1 }}>
                    <Skeleton variant="text" width="42%" height={18} />
                    <Skeleton variant="text" width="90%" height={16} />
                    <Skeleton variant="text" width="60%" height={16} />
                  </Box>
                </Stack>
              ))}
            </Stack>
          ) : isError ? (
            <ErrorState
              title="Could not load comments"
              message="Please try again."
              onRetry={refetch}
            />
          ) : comments.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <MessageCircle size={30} style={{ opacity: 0.4, marginBottom: 10 }} />
              <Typography variant="body2" color="text.secondary">
                No comments yet. Start the conversation.
              </Typography>
            </Box>
          ) : (
            <Stack divider={<Divider sx={{ borderColor: isDark ? '#202C3E' : '#E6ECF4', my: 1.5 }} />}>
              {comments.map((comment) => (
                <Stack key={comment.id} direction="row" spacing={1.35} alignItems="flex-start">
                  <UserAvatar
                    userId={comment.author?.id}
                    username={comment.author?.username}
                    src={comment.author?.avatarUrl}
                    size={34}
                    onClick={() => comment.author?.id && navigate(`/profile/${comment.author.id}`)}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack direction="row" spacing={0.85} alignItems="baseline" sx={{ mb: 0.25 }}>
                      <Typography
                        variant="body2"
                        onClick={() => comment.author?.id && navigate(`/profile/${comment.author.id}`)}
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        {comment.author?.username}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.74rem' }}>
                        {formatRelativeTime(comment.createdAt)}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      className="post-text-content"
                      sx={{ color: 'text.primary', fontSize: '0.9rem' }}
                    >
                      {comment.text}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          )}
        </Box>

        {/* Sticky comment input */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: 1.5,
            px: 2,
            borderTop: '1px solid',
            borderColor: isDark ? '#202C3E' : '#E6ECF4',
            bgcolor: 'background.paper',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexShrink: 0,
          }}
        >
          <Box
            className="focus-halo"
            sx={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              bgcolor: isDark ? '#1C2739' : '#F1F5F9',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '12px',
              px: 1.5,
              py: 0.75,
            }}
          >
            <InputBase
              fullWidth
              multiline
              maxRows={3}
              placeholder={isAuthenticated ? 'Write a comment...' : 'Log in to comment...'}
              value={text}
              onChange={(e) => setTextForPost(e.target.value)}
              onFocus={() => {
                if (!isAuthenticated) openAuthPrompt('Log in to write a comment.');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              inputProps={{ 'aria-label': 'Write a comment' }}
              sx={{ fontSize: '0.9rem', color: 'text.primary' }}
            />
          </Box>
          <IconButton
            type="submit"
            disabled={!text.trim() || createMutation.isPending}
            aria-label="Send comment"
            sx={{
              width: 40,
              height: 40,
              borderRadius: '12px',
              bgcolor: text.trim() ? '#007BFF' : isDark ? '#1C2739' : '#E2E8F0',
              color: text.trim() ? '#FFFFFF' : 'text.disabled',
              '&:hover': { bgcolor: text.trim() ? '#0066D6' : undefined },
            }}
          >
            {createMutation.isPending ? <CircularProgress size={16} color="inherit" /> : <Send size={17} />}
          </IconButton>
        </Box>
      </Paper>
    </Box>
  );
}
