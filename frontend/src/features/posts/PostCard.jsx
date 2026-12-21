import { useState } from 'react';
import {
  Box,
  Button,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import {
  Heart,
  ImageOff,
  MessageCircle,
  MoreHorizontal,
  Share2,
  Trash2,
  User,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { UserAvatar } from '../../components/common/UserAvatar';
import { ConfirmDialog } from '../../components/feedback/ConfirmDialog';
import { useAuth } from '../../providers/AuthContext';
import { formatCount, formatRelativeTime } from '../../utils/formatters';
import { CommentsPanel } from '../comments/CommentsPanel';
import { LikesModal } from '../likes/LikesModal';
import { ImageViewerModal } from './ImageViewerModal';
import { useDeletePostMutation, useToggleLikeMutation } from './usePostQueries';

const LONG_TEXT_LIMIT = 260;

export function PostCard({
  post,
  isTourTarget = false,
  isSelected = false,
  onSelectComments,
}) {
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthPrompt } = useAuth();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [likesOpen, setLikesOpen] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [popping, setPopping] = useState(false);

  const toggleLikeMutation = useToggleLikeMutation();
  const deleteMutation = useDeletePostMutation();

  const isOwner = Boolean(isAuthenticated && user?.id && post.author?.id === user.id);
  const isLongText = Boolean(post.text && post.text.length > LONG_TEXT_LIMIT);
  const displayText =
    isLongText && !expanded ? `${post.text.slice(0, LONG_TEXT_LIMIT).trimEnd()}...` : post.text;
  const isEdited = Boolean(post.updatedAt && post.updatedAt !== post.createdAt);

  const handleLikeClick = () => {
    if (!isAuthenticated) {
      openAuthPrompt('Log in to like posts on 3W Social.');
      return;
    }
    if (toggleLikeMutation.isPending) return;

    setPopping(true);
    window.setTimeout(() => setPopping(false), 300);

    toggleLikeMutation.mutate({
      postId: post.id,
      currentlyLiked: Boolean(post.isLiked),
    });
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?post=${post.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${post.author?.username} on 3W Social`,
          text: post.text?.slice(0, 100) || 'Check out this post on 3W Social',
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Post link copied!');
      } else {
        toast.success('Share link ready.');
      }
    } catch {
      // user cancelled native share dialog
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(post.id);
      setConfirmDeleteOpen(false);
    } catch {
      // toast handled in mutation
    }
  };

  const goToAuthor = () => {
    if (post.author?.id) navigate(`/profile/${post.author.id}`);
  };

  return (
    <>
      <Paper
        component="article"
        data-tour={isTourTarget ? 'post-card' : undefined}
        sx={{
          borderRadius: '16px',
          bgcolor: 'background.paper',
          borderColor: isSelected ? 'var(--app-primary-accent)' : 'divider',
          overflow: 'hidden',
          transition: 'border-color 160ms ease',
          '&:hover': {
            borderColor: isSelected ? 'var(--app-primary-accent)' : 'var(--app-border-strong)',
          },
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 2.25 } }}>
          {/* Author Header */}
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
            <UserAvatar
              userId={post.author?.id}
              username={post.author?.username}
              src={post.author?.avatarUrl}
              size={42}
              onClick={goToAuthor}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                noWrap
                onClick={goToAuthor}
                sx={{
                  fontWeight: 700,
                  cursor: 'pointer',
                  lineHeight: 1.25,
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                {post.author?.username || 'Unknown user'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatRelativeTime(post.createdAt)}
                {isEdited ? ' · Edited' : ''}
              </Typography>
            </Box>
            <IconButton
              size="small"
              aria-label="Post options"
              onClick={(e) => setMenuAnchor(e.currentTarget)}
              sx={{ color: 'text.secondary' }}
            >
              <MoreHorizontal size={20} />
            </IconButton>
          </Stack>

          {/* Post Text */}
          {post.text && (
            <Box sx={{ mb: post.imageUrl ? 1.5 : 1 }}>
              <Typography
                variant="body1"
                className="post-text-content"
                sx={{ color: 'text.primary', fontSize: '0.95rem' }}
              >
                {displayText}
              </Typography>
              {isLongText && (
                <Button
                  size="small"
                  onClick={() => setExpanded((prev) => !prev)}
                  sx={{ px: 0, py: 0.25, mt: 0.25, minWidth: 'auto', fontSize: '0.82rem' }}
                >
                  {expanded ? 'Show less' : 'Read more'}
                </Button>
              )}
            </Box>
          )}

          {/* Post Image */}
          {post.imageUrl && (
            <Box
              onClick={() => {
                if (!imgError) setViewerOpen(true);
              }}
              sx={{
                position: 'relative',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.default',
                cursor: imgError ? 'default' : 'zoom-in',
                mb: 1,
                minHeight: imgLoaded || imgError ? 0 : 200,
              }}
            >
              {!imgLoaded && !imgError && (
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={240}
                  sx={{ position: 'absolute', inset: 0 }}
                />
              )}
              {imgError ? (
                <Box
                  sx={{
                    py: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                    color: 'text.secondary',
                  }}
                >
                  <ImageOff size={28} />
                  <Typography variant="caption">Image could not be loaded</Typography>
                </Box>
              ) : (
                <Box
                  component="img"
                  src={post.imageUrl}
                  alt={`Post by ${post.author?.username || 'user'}`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgError(true)}
                  sx={{
                    width: '100%',
                    maxHeight: 560,
                    objectFit: 'contain',
                    display: 'block',
                    opacity: imgLoaded ? 1 : 0,
                    transition: 'opacity 220ms ease',
                  }}
                />
              )}
            </Box>
          )}

          {/* Summary Row */}
          {(post.likesCount > 0 || post.commentsCount > 0) && (
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mt: 1, mb: 0.75, px: 0.25 }}
            >
              <Typography
                variant="caption"
                component="button"
                type="button"
                className="tabular-nums"
                onClick={() => setLikesOpen(true)}
                sx={{
                  background: 'none',
                  border: 'none',
                  p: 0,
                  cursor: post.likesCount > 0 ? 'pointer' : 'default',
                  color: 'text.secondary',
                  fontWeight: 600,
                  '&:hover': post.likesCount > 0 ? { color: 'primary.main', textDecoration: 'underline' } : {},
                }}
              >
                {post.likesCount > 0
                  ? `${formatCount(post.likesCount)} ${post.likesCount === 1 ? 'like' : 'likes'}`
                  : ''}
              </Typography>
              <Typography
                variant="caption"
                component="button"
                type="button"
                className="tabular-nums"
                onClick={() => setCommentsOpen((prev) => !prev)}
                sx={{
                  background: 'none',
                  border: 'none',
                  p: 0,
                  cursor: 'pointer',
                  color: 'text.secondary',
                  fontWeight: 600,
                  '&:hover': { color: 'primary.main', textDecoration: 'underline' },
                }}
              >
                {post.commentsCount > 0
                  ? `${formatCount(post.commentsCount)} ${post.commentsCount === 1 ? 'comment' : 'comments'}`
                  : ''}
              </Typography>
            </Stack>
          )}

          <Divider sx={{ my: 1 }} />

          {/* Action Bar */}
          <Stack direction="row" justifyContent="flex-start" alignItems="center" spacing={1.25}>
            <Button
              className="tabular-nums"
              onClick={handleLikeClick}
              aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
              aria-pressed={Boolean(post.isLiked)}
              startIcon={
                <Heart
                  size={19}
                  fill={post.isLiked ? 'var(--app-liked)' : 'none'}
                  color={post.isLiked ? 'var(--app-liked)' : 'currentColor'}
                  className={popping ? 'like-pop' : ''}
                />
              }
              sx={{
                px: 1.5,
                py: 0.7,
                minWidth: 'auto',
                borderRadius: '10px',
                color: post.isLiked ? 'var(--app-liked)' : 'text.secondary',
                fontWeight: post.isLiked ? 600 : 500,
                '&:hover': {
                  bgcolor: post.isLiked ? 'rgba(251, 113, 133, 0.12)' : 'action.hover',
                },
              }}
            >
              {formatCount(post.likesCount)}
            </Button>

            <Button
              className="tabular-nums"
              onClick={() => {
                if (onSelectComments && window.innerWidth >= 1200) {
                  onSelectComments(post);
                } else {
                  setCommentsOpen((prev) => !prev);
                }
              }}
              aria-label="Comments"
              startIcon={
                <MessageCircle
                  size={19}
                  color={isSelected || commentsOpen ? 'var(--app-primary-accent)' : 'currentColor'}
                />
              }
              sx={{
                px: 1.5,
                py: 0.7,
                minWidth: 'auto',
                borderRadius: '10px',
                color: isSelected || commentsOpen ? 'var(--app-primary-accent)' : 'text.secondary',
                fontWeight: isSelected || commentsOpen ? 600 : 500,
                bgcolor: isSelected ? 'var(--app-selected-nav)' : 'transparent',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              {formatCount(post.commentsCount)}
            </Button>

            <Button
              onClick={handleShare}
              aria-label="Share post"
              startIcon={<Share2 size={18} />}
              sx={{
                px: 1.5,
                py: 0.7,
                minWidth: 'auto',
                borderRadius: '10px',
                color: 'text.secondary',
                fontWeight: 500,
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              Share
            </Button>
          </Stack>
        </Box>

        <CommentsPanel
          postId={post.id}
          open={commentsOpen}
          onClose={() => setCommentsOpen(false)}
        />
      </Paper>

      {/* Post Actions Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem
          onClick={() => {
            setMenuAnchor(null);
            goToAuthor();
          }}
        >
          <ListItemIcon><User size={16} /></ListItemIcon>
          <ListItemText>View Profile</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            setMenuAnchor(null);
            handleShare();
          }}
        >
          <ListItemIcon><Share2 size={16} /></ListItemIcon>
          <ListItemText>Copy link</ListItemText>
        </MenuItem>
        {isOwner && (
          <MenuItem
            onClick={() => {
              setMenuAnchor(null);
              setConfirmDeleteOpen(true);
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon sx={{ color: 'error.main' }}><Trash2 size={16} /></ListItemIcon>
            <ListItemText>Delete post</ListItemText>
          </MenuItem>
        )}
      </Menu>

      <LikesModal postId={post.id} open={likesOpen} onClose={() => setLikesOpen(false)} />
      <ImageViewerModal
        open={viewerOpen}
        src={post.imageUrl}
        alt={`Post by ${post.author?.username || 'user'}`}
        onClose={() => setViewerOpen(false)}
      />
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this post?"
        description="This will permanently remove your post and its comments from the feed."
        confirmLabel="Delete"
        destructive
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onClose={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
