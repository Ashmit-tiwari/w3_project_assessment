import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputBase,
  LinearProgress,
  Paper,
  Popover,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { Camera, RefreshCw, Send, Smile, X } from 'lucide-react';
import { UserAvatar } from '../../components/common/UserAvatar';
import { APP_CONFIG, QUICK_EMOJIS } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { validateImageFile } from '../../utils/formatters';
import { useCreatePostMutation } from './usePostQueries';

export function CreatePostCard({ inputRef: externalRef, onPostCreated }) {
  const { user, isAuthenticated, openAuthPrompt } = useAuth();
  const internalRef = useRef(null);
  const fileInputRef = useRef(null);
  const textRef = externalRef || internalRef;

  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [validationError, setValidationError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const createPostMutation = useCreatePostMutation();

  // Revoke object URL whenever preview changes or component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectFile = (file) => {
    if (!file) return;
    setValidationError('');
    const err = validateImageFile(file, APP_CONFIG.allowedImageTypes, APP_CONFIG.maxImageSizeBytes);
    if (err) {
      setValidationError(err);
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleEmojiClick = (emoji) => {
    setText((prev) => `${prev}${emoji}`.slice(0, APP_CONFIG.maxPostLength));
    setEmojiAnchor(null);
    textRef.current?.focus();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (!isAuthenticated) {
      openAuthPrompt('Log in to upload an image and create a post.');
      return;
    }
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) handleSelectFile(dropped);
  };

  const handlePaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type?.startsWith('image/')) {
        if (!isAuthenticated) {
          openAuthPrompt('Log in to paste and upload images.');
          return;
        }
        const file = item.getAsFile();
        if (file) handleSelectFile(file);
        break;
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      openAuthPrompt('Log in to publish a post on 3W Social.');
      return;
    }
    const trimmed = text.trim();
    if (!trimmed && !imageFile) {
      setValidationError('Write a message or attach an image to post.');
      return;
    }
    if (createPostMutation.isPending) return;

    setValidationError('');
    setUploadProgress(0);

    try {
      const created = await createPostMutation.mutateAsync({
        text: trimmed,
        imageFile,
        onUploadProgress: (pct) => setUploadProgress(pct),
      });
      setText('');
      handleRemoveImage();
      setUploadProgress(0);
      onPostCreated?.(created);
    } catch {
      // Preserve draft & preview on failure so the user can retry
      setUploadProgress(0);
    }
  };

  const canSubmit = (text.trim().length > 0 || Boolean(imageFile)) && !createPostMutation.isPending;

  return (
    <Paper
      component="form"
      data-tour="composer"
      onSubmit={handleSubmit}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`focus-halo${isDragging ? ' composer-dropzone-active' : ''}`}
      sx={{
        p: { xs: 1.75, sm: 2.25 },
        borderRadius: '18px',
        bgcolor: 'background.paper',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: isAuthenticated ? 1.5 : 0.75 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem' }}>
          Create Post
        </Typography>
        {text.length > 0 && (
          <Typography
            variant="caption"
            color={text.length >= APP_CONFIG.maxPostLength ? 'error.main' : 'text.secondary'}
            sx={{ fontWeight: 600 }}
          >
            {text.length}/{APP_CONFIG.maxPostLength}
          </Typography>
        )}
      </Stack>

      {!isAuthenticated && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.25 }}>
          Browsing as guest — log in to publish posts, like, and comment.
        </Typography>
      )}

      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <UserAvatar
          username={isAuthenticated ? user.username : 'Guest'}
          src={isAuthenticated ? user.avatarUrl : null}
          isGuest={!isAuthenticated}
          size={40}
          sx={{ mt: 0.25 }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <InputBase
            inputRef={textRef}
            fullWidth
            multiline
            minRows={2}
            maxRows={8}
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => {
              setValidationError('');
              setText(e.target.value.slice(0, APP_CONFIG.maxPostLength));
            }}
            onPaste={handlePaste}
            onFocus={() => {
              if (!isAuthenticated) {
                openAuthPrompt('Log in to share your thoughts with the community.');
              }
            }}
            inputProps={{ 'aria-label': 'Write a post' }}
            sx={{
              fontSize: '0.96rem',
              lineHeight: 1.5,
              color: 'text.primary',
              pb: 1.25,
            }}
          />

          {previewUrl && (
            <Box
              sx={{
                position: 'relative',
                mb: 1.5,
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.default',
              }}
            >
              <Box
                component="img"
                src={previewUrl}
                alt="Selected upload preview"
                sx={{
                  width: '100%',
                  maxHeight: 340,
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
              <Stack direction="row" spacing={0.75} sx={{ position: 'absolute', top: 8, right: 8 }}>
                <Tooltip title="Replace image">
                  <IconButton
                    size="small"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Replace selected image"
                    sx={{
                      bgcolor: 'rgba(11, 16, 30, 0.82)',
                      color: '#FFFFFF',
                      '&:hover': { bgcolor: 'primary.main' },
                    }}
                  >
                    <RefreshCw size={15} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Remove image">
                  <IconButton
                    size="small"
                    onClick={handleRemoveImage}
                    aria-label="Remove selected image"
                    sx={{
                      bgcolor: 'rgba(11, 16, 30, 0.82)',
                      color: '#FFFFFF',
                      '&:hover': { bgcolor: 'error.main' },
                    }}
                  >
                    <X size={16} />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Box>
          )}
        </Box>
      </Stack>

      <Box
        sx={{
          height: '1px',
          bgcolor: 'divider',
          mb: 1.25,
          mt: 0.25,
        }}
      />

      {validationError && (
        <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2.5, py: 0.25 }}>
          {validationError}
        </Alert>
      )}

      {createPostMutation.isPending && uploadProgress > 0 && (
        <LinearProgress
          variant="determinate"
          value={uploadProgress}
          sx={{ mb: 1.25, borderRadius: 99, height: 4 }}
        />
      )}

      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
        <Stack direction="row" spacing={0.5} alignItems="center">
          <input
            ref={fileInputRef}
            type="file"
            accept={APP_CONFIG.allowedImageTypes.join(',')}
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleSelectFile(file);
            }}
          />
          <Tooltip title="Add image">
            <IconButton
              aria-label="Upload image"
              onClick={() => {
                if (!isAuthenticated) {
                  openAuthPrompt('Log in to upload images.');
                  return;
                }
                fileInputRef.current?.click();
              }}
              sx={{ color: 'primary.main' }}
            >
              <Camera size={21} strokeWidth={1.9} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Add emoji">
            <IconButton
              aria-label="Insert emoji"
              onClick={(e) => setEmojiAnchor(e.currentTarget)}
              sx={{ color: 'primary.main' }}
            >
              <Smile size={21} strokeWidth={1.9} />
            </IconButton>
          </Tooltip>
        </Stack>

        <Button
          type="submit"
          variant={canSubmit ? 'contained' : 'outlined'}
          disabled={!canSubmit}
          startIcon={
            createPostMutation.isPending ? (
              <CircularProgress size={15} color="inherit" />
            ) : (
              <span className="icon-nudge">
                <Send size={15} />
              </span>
            )
          }
          sx={{
            px: 2.5,
            py: 0.75,
            borderRadius: '12px',
            borderColor: canSubmit ? 'transparent' : 'divider',
            color: canSubmit ? '#FFFFFF' : 'text.secondary',
            fontWeight: 700,
            background: canSubmit
              ? 'linear-gradient(110deg, #00B4FF 0%, #2563EB 54%, #9333EA 100%)'
              : 'transparent',
            boxShadow: canSubmit ? '0 4px 14px rgba(37, 99, 235, 0.32)' : 'none',
            '&:hover': {
              background: canSubmit
                ? 'linear-gradient(110deg, #00C6FF 0%, #2F6DF6 54%, #A855F7 100%)'
                : 'action.hover',
            },
          }}
        >
          {createPostMutation.isPending ? 'Posting...' : 'Post'}
        </Button>
      </Stack>

      <Popover
        open={Boolean(emojiAnchor)}
        anchorEl={emojiAnchor}
        onClose={() => setEmojiAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{ paper: { sx: { p: 1.25, borderRadius: 3, maxWidth: 264 } } }}
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 0.25 }}>
          {QUICK_EMOJIS.map((emoji) => (
            <IconButton
              key={emoji}
              size="small"
              onClick={() => handleEmojiClick(emoji)}
              sx={{ fontSize: '1.15rem', width: 36, height: 36 }}
            >
              {emoji}
            </IconButton>
          ))}
        </Box>
      </Popover>
    </Paper>
  );
}
