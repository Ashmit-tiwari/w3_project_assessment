import { useMemo, useRef, useState } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Link,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  Calendar,
  Camera,
  Check,
  Edit3,
  Globe,
  Grid,
  Info,
  LogOut,
  MapPin,
  Settings,
  Share2,
  Trash2,
  User as UserIcon,
  FileText,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { UserAvatar } from '../components/common/UserAvatar';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { AppShell } from '../components/layout/AppShell';
import { SocialHeader } from '../components/layout/SocialHeader';
import { ROUTES } from '../config/constants';
import { FeedList } from '../features/posts/FeedList';
import { ImageViewerModal } from '../features/posts/ImageViewerModal';
import { useAuth } from '../providers/AuthContext';
import { userService } from '../services/userService';
import { extractErrorMessage, formatCount } from '../utils/formatters';
import { readLocalProfileMeta, saveLocalProfileMeta } from '../utils/profileAvatarStore';

/**
 * Downscale a selected avatar image to a compact square JPEG Data URL
 * so it previews crisply and fits cleanly inside browser storage.
 */
function resizeAvatarToDataUrl(file, maxSize = 320) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function ProfilePage() {
  const { userId: routeUserId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, isAuthenticated, logout } = useAuth();

  const targetUserId = routeUserId || currentUser?.id || null;
  const isOwnProfile = Boolean(
    isAuthenticated && currentUser?.id && targetUserId === currentUser.id
  );

  const [activeTab, setActiveTab] = useState('posts');
  const [viewerSrc, setViewerSrc] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [pendingAvatar, setPendingAvatar] = useState(null);
  const [avatarError, setAvatarError] = useState('');
  const [localMeta, setLocalMeta] = useState(() => readLocalProfileMeta(targetUserId));
  const [draft, setDraft] = useState({
    avatarDataUrl: '',
    headline: '',
    bio: '',
    location: '',
    website: '',
    interests: '',
  });
  const avatarInputRef = useRef(null);
  const modalAvatarInputRef = useRef(null);

  const profileQuery = useQuery({
    queryKey: ['users', 'profile', targetUserId],
    queryFn: ({ signal }) => userService.getProfile(targetUserId, signal),
    enabled: Boolean(targetUserId),
  });

  const postsQuery = useInfiniteQuery({
    queryKey: ['users', 'posts', targetUserId],
    queryFn: ({ pageParam = null, signal }) =>
      userService.getUserPosts(targetUserId, { cursor: pageParam }, signal),
    initialPageParam: null,
    getNextPageParam: (lastPage) => (lastPage?.hasMore ? lastPage.nextCursor : undefined),
    enabled: Boolean(targetUserId),
  });

  const profile = profileQuery.data;
  const effectiveMeta = isOwnProfile ? { ...readLocalProfileMeta(targetUserId), ...localMeta } : {};

  const mediaPosts = useMemo(() => {
    const list = [];
    for (const page of postsQuery.data?.pages || []) {
      for (const post of page.posts || []) {
        if (post.imageUrl) list.push(post);
      }
    }
    return list;
  }, [postsQuery.data]);

  const joinedLabel = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
    : null;

  const displayAvatarUrl = pendingAvatar || effectiveMeta.avatarDataUrl || profile?.avatarUrl || null;
  const displayBio = effectiveMeta.bio || profile?.bio || '';
  const displayHeadline = effectiveMeta.headline || '';
  const displayLocation = effectiveMeta.location || '';
  const displayWebsite = effectiveMeta.website || '';
  const interestTags = useMemo(() => {
    if (!effectiveMeta.interests) return [];
    return String(effectiveMeta.interests)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 8);
  }, [effectiveMeta.interests]);

  const handleAvatarFileSelected = async (file, saveImmediately = false) => {
    if (!file) return;
    setAvatarError('');
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      const msg = 'Please select a JPG, PNG, WebP, or GIF image.';
      setAvatarError(msg);
      toast.error(msg);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      const msg = 'Profile photo must be 5 MB or smaller.';
      setAvatarError(msg);
      toast.error(msg);
      return;
    }
    try {
      const dataUrl = await resizeAvatarToDataUrl(file, 320);
      if (saveImmediately) {
        // Stage photo for explicit preview + Save photo confirmation
        setPendingAvatar(dataUrl);
      } else {
        setDraft((prev) => ({ ...prev, avatarDataUrl: dataUrl }));
      }
    } catch {
      const msg = 'Could not process the selected image. Try another file.';
      setAvatarError(msg);
      toast.error(msg);
    }
  };

  const handleSavePendingAvatar = () => {
    if (!pendingAvatar) return;
    const nextMeta = { ...effectiveMeta, avatarDataUrl: pendingAvatar };
    if (saveLocalProfileMeta(targetUserId, nextMeta)) {
      setLocalMeta(nextMeta);
      setPendingAvatar(null);
      toast.success('Profile photo saved across the app.');
    } else {
      toast.error('Browser storage is full. Please try a smaller photo.');
    }
  };

  const openEditor = () => {
    setAvatarError('');
    setDraft({
      avatarDataUrl: effectiveMeta.avatarDataUrl || '',
      headline: displayHeadline,
      bio: displayBio,
      location: displayLocation,
      website: displayWebsite,
      interests: interestTags.join(', '),
    });
    setEditOpen(true);
  };

  const handleSaveMeta = (e) => {
    e.preventDefault();
    const cleaned = {
      avatarDataUrl: draft.avatarDataUrl || '',
      headline: draft.headline.trim().slice(0, 80),
      bio: draft.bio.trim().slice(0, 260),
      location: draft.location.trim().slice(0, 60),
      website: draft.website.trim().slice(0, 120),
      interests: draft.interests.trim().slice(0, 160),
    };
    if (!saveLocalProfileMeta(targetUserId, cleaned)) {
      toast.error('Could not save profile details (browser storage full).');
      return;
    }
    setLocalMeta(cleaned);
    setPendingAvatar(null);
    setEditOpen(false);
    toast.success('Profile saved across the app.');
  };

  const handleShareProfile = async () => {
    const url = `${window.location.origin}/profile/${targetUserId}`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        toast.success('Profile link copied!');
      }
    } catch {
      toast.success('Profile link ready.');
    }
  };

  const safeWebsiteUrl =
    displayWebsite && /^https?:\/\//i.test(displayWebsite)
      ? displayWebsite
      : displayWebsite
      ? `https://${displayWebsite}`
      : '';

  const tabs = [
    { key: 'posts', label: 'Posts', icon: FileText },
    { key: 'media', label: `Media (${mediaPosts.length})`, icon: Grid },
    { key: 'about', label: 'About', icon: Info },
  ];

  return (
    <AppShell>
      <Stack spacing={2}>
        <SocialHeader title={isOwnProfile ? 'Profile' : 'Member Profile'} showSearch={false} />

        <Box sx={{ px: { xs: 2, md: 0 } }}>
          {!targetUserId ? (
            <EmptyState
              icon={<UserIcon size={26} />}
              title="Sign in to view your profile"
              description="Create an account or log in to manage your profile and see your posts."
              actionLabel="Log in"
              onAction={() => navigate(ROUTES.login)}
            />
          ) : profileQuery.isLoading ? (
            <Paper sx={{ borderRadius: '16px', overflow: 'hidden' }}>
              <Skeleton variant="rectangular" height={120} />
              <Box sx={{ p: 3 }}>
                <Skeleton variant="circular" width={84} height={84} sx={{ mt: -7, mb: 2 }} />
                <Skeleton variant="text" width="38%" height={28} />
                <Skeleton variant="text" width="24%" height={18} />
              </Box>
            </Paper>
          ) : profileQuery.isError ? (
            <ErrorState
              title="Profile unavailable"
              message={extractErrorMessage(profileQuery.error, 'Could not load this profile.')}
              onRetry={() => profileQuery.refetch()}
            />
          ) : (
            <Stack spacing={2}>
              {/* Clean Banner-Free Profile Card */}
              <Paper sx={{ borderRadius: '16px', overflow: 'hidden' }}>
                <Box sx={{ p: { xs: 2.25, sm: 3 } }}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    justifyContent="space-between"
                    gap={2}
                    sx={{ mb: 2 }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0 }}>
                      <Box sx={{ position: 'relative', display: 'inline-block', flexShrink: 0 }}>
                        <UserAvatar
                          userId={targetUserId}
                          username={profile.username}
                          src={displayAvatarUrl}
                          size={84}
                          onClick={() => {
                            if (displayAvatarUrl) setViewerSrc(displayAvatarUrl);
                          }}
                          sx={{
                            border: '2px solid',
                            borderColor: pendingAvatar ? 'var(--app-primary-accent)' : 'divider',
                          }}
                        />
                        {isOwnProfile && (
                          <>
                            <input
                              ref={avatarInputRef}
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif"
                              hidden
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (file) handleAvatarFileSelected(file, true);
                              }}
                            />
                            <Tooltip title="Change profile photo">
                              <IconButton
                                size="small"
                                aria-label="Change profile photo"
                                onClick={() => avatarInputRef.current?.click()}
                                sx={{
                                  position: 'absolute',
                                  right: 0,
                                  bottom: 0,
                                  width: 30,
                                  height: 30,
                                  bgcolor: 'var(--app-primary)',
                                  color: '#FFFFFF',
                                  border: '2px solid',
                                  borderColor: 'background.paper',
                                  '&:hover': { bgcolor: 'var(--app-primary-strong)' },
                                }}
                              >
                                <Camera size={14} />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      </Box>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h5" noWrap sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                          {profile.username}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          @{profile.username.toLowerCase()}
                          {displayHeadline ? ` · ${displayHeadline}` : ''}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {isOwnProfile && (
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Edit3 size={15} />}
                          onClick={openEditor}
                          sx={{ borderRadius: '10px', bgcolor: 'var(--app-primary)', '&:hover': { bgcolor: 'var(--app-primary-strong)' } }}
                        >
                          Edit profile
                        </Button>
                      )}
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Share2 size={15} />}
                        onClick={handleShareProfile}
                        sx={{ borderRadius: '10px' }}
                      >
                        Share
                      </Button>
                      {isOwnProfile && (
                        <Button
                          variant="outlined"
                          size="small"
                          aria-label="Settings"
                          onClick={() => navigate(ROUTES.settings)}
                          sx={{ borderRadius: '10px', minWidth: 40, px: 1.25 }}
                        >
                          <Settings size={16} />
                        </Button>
                      )}
                      {isOwnProfile && (
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          aria-label="Logout"
                          onClick={async () => {
                            await logout();
                            navigate(ROUTES.home);
                          }}
                          sx={{ borderRadius: '10px', minWidth: 40, px: 1.25 }}
                        >
                          <LogOut size={16} />
                        </Button>
                      )}
                    </Stack>
                  </Stack>

                  {/* Explicit Save / Cancel confirmation bar when a new photo is picked */}
                  {pendingAvatar && (
                    <Alert
                      severity="info"
                      sx={{
                        mb: 2,
                        borderRadius: '12px',
                        alignItems: 'center',
                        '& .MuiAlert-message': { flex: 1 },
                      }}
                      action={
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<Check size={14} />}
                            onClick={handleSavePendingAvatar}
                            sx={{ borderRadius: '8px', bgcolor: 'var(--app-primary)', '&:hover': { bgcolor: 'var(--app-primary-strong)' } }}
                          >
                            Save photo
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<X size={14} />}
                            onClick={() => setPendingAvatar(null)}
                            sx={{ borderRadius: '8px' }}
                          >
                            Cancel
                          </Button>
                        </Stack>
                      }
                    >
                      New photo selected — click <strong>Save photo</strong> to apply it to your profile and posts.
                    </Alert>
                  )}

                  {displayBio && (
                    <Typography variant="body2" sx={{ color: 'text.primary', mb: 1.5, maxWidth: '64ch', lineHeight: 1.55 }}>
                      {displayBio}
                    </Typography>
                  )}

                  <Stack direction="row" flexWrap="wrap" gap={2} sx={{ color: 'text.secondary', mb: 1.5 }}>
                    {displayLocation && (
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <MapPin size={14} />
                        <Typography variant="caption">{displayLocation}</Typography>
                      </Stack>
                    )}
                    {safeWebsiteUrl && (
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Globe size={14} />
                        <Link
                          href={safeWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="caption"
                          underline="hover"
                          sx={{ color: 'primary.light' }}
                        >
                          {displayWebsite.replace(/^https?:\/\//i, '')}
                        </Link>
                      </Stack>
                    )}
                    {joinedLabel && (
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Calendar size={14} />
                        <Typography variant="caption">Joined {joinedLabel}</Typography>
                      </Stack>
                    )}
                  </Stack>

                  {interestTags.length > 0 && (
                    <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mb: 1.75 }}>
                      {interestTags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            borderRadius: '8px',
                            bgcolor: 'rgba(21, 149, 255, 0.12)',
                            color: 'primary.light',
                            fontWeight: 600,
                            fontSize: '0.74rem',
                          }}
                        />
                      ))}
                    </Stack>
                  )}

                  <Stack
                    direction="row"
                    spacing={0}
                    divider={<Divider orientation="vertical" flexItem sx={{ borderColor: 'divider' }} />}
                    sx={{
                      mt: 1.75,
                      borderTop: '1px solid',
                      borderColor: 'divider',
                      pt: 1.75,
                    }}
                  >
                    <Box sx={{ pr: { xs: 2.5, sm: 4 } }}>
                      <Typography variant="h6" className="tabular-nums" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                        {formatCount(typeof profile.postsCount === 'number' ? profile.postsCount : 0)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Posts
                      </Typography>
                    </Box>
                    {typeof profile.totalLikesReceived === 'number' && (
                      <Box sx={{ px: { xs: 2.5, sm: 4 } }}>
                        <Typography variant="h6" className="tabular-nums" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                          {formatCount(profile.totalLikesReceived)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Likes received
                        </Typography>
                      </Box>
                    )}
                    {typeof profile.totalCommentsReceived === 'number' && (
                      <Box sx={{ pl: { xs: 2.5, sm: 4 } }}>
                        <Typography variant="h6" className="tabular-nums" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                          {formatCount(profile.totalCommentsReceived)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Comments
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </Box>

                {/* Profile Tabs */}
                <Box
                  role="tablist"
                  aria-label="Profile sections"
                  sx={{
                    display: 'flex',
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    px: { xs: 1.5, sm: 3 },
                    gap: { xs: 2, sm: 3.5 },
                  }}
                >
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.key;
                    return (
                      <ButtonBase
                        key={tab.key}
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.key)}
                        sx={{
                          position: 'relative',
                          py: 1.5,
                          gap: 0.75,
                          color: active ? 'text.primary' : 'text.secondary',
                          fontWeight: active ? 600 : 500,
                          fontSize: '0.9rem',
                          borderBottom: '2.5px solid',
                          borderColor: active ? 'var(--app-primary-accent)' : 'transparent',
                        }}
                      >
                        <Icon size={16} />
                        {tab.label}
                      </ButtonBase>
                    );
                  })}
                </Box>
              </Paper>

              {/* Tab Content */}
              {activeTab === 'posts' && (
                <FeedList
                  query={postsQuery}
                  emptyTitle={isOwnProfile ? 'You have not posted yet' : 'No posts yet'}
                  emptyDescription={
                    isOwnProfile
                      ? 'Share your first update with the community.'
                      : 'This member has not shared any posts yet.'
                  }
                  emptyActionLabel={isOwnProfile ? 'Create a post' : undefined}
                  onEmptyAction={
                    isOwnProfile ? () => navigate(`${ROUTES.home}?compose=true`) : undefined
                  }
                />
              )}

              {activeTab === 'media' && (
                mediaPosts.length === 0 ? (
                  <EmptyState
                    icon={<Grid size={26} />}
                    title="No photos yet"
                    description="Posts containing images will appear here in a clean gallery."
                  />
                ) : (
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                      gap: 1.5,
                    }}
                  >
                    {mediaPosts.map((post) => (
                      <Box
                        key={post.id}
                        onClick={() => setViewerSrc(post.imageUrl)}
                        sx={{
                          aspectRatio: '1 / 1',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          border: '1px solid',
                          borderColor: 'divider',
                          cursor: 'zoom-in',
                          bgcolor: 'background.paper',
                        }}
                      >
                        <Box
                          component="img"
                          src={post.imageUrl}
                          alt={`Media by ${profile.username}`}
                          loading="lazy"
                          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </Box>
                    ))}
                  </Box>
                )
              )}

              {activeTab === 'about' && (
                <Paper sx={{ p: { xs: 2.25, sm: 3 }, borderRadius: '16px' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                    About {profile.username}
                  </Typography>
                  <Stack spacing={1.25}>
                    <Typography variant="body2" color="text.secondary">
                      <strong style={{ color: 'var(--app-text)' }}>Bio:</strong>{' '}
                      {displayBio || 'No bio added yet.'}
                    </Typography>
                    {displayHeadline && (
                      <Typography variant="body2" color="text.secondary">
                        <strong style={{ color: 'var(--app-text)' }}>Headline:</strong> {displayHeadline}
                      </Typography>
                    )}
                    {displayLocation && (
                      <Typography variant="body2" color="text.secondary">
                        <strong style={{ color: 'var(--app-text)' }}>Location:</strong> {displayLocation}
                      </Typography>
                    )}
                    {safeWebsiteUrl && (
                      <Typography variant="body2" color="text.secondary">
                        <strong style={{ color: 'var(--app-text)' }}>Website:</strong>{' '}
                        <Link href={safeWebsiteUrl} target="_blank" rel="noopener noreferrer" underline="hover">
                          {displayWebsite}
                        </Link>
                      </Typography>
                    )}
                    {joinedLabel && (
                      <Typography variant="body2" color="text.secondary">
                        <strong style={{ color: 'var(--app-text)' }}>Joined:</strong> {joinedLabel}
                      </Typography>
                    )}
                  </Stack>
                </Paper>
              )}
            </Stack>
          )}
        </Box>
      </Stack>

      {/* Edit Profile Dialog (local browser extension — does not modify backend contract) */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Edit profile details</DialogTitle>
        <Box component="form" onSubmit={handleSaveMeta}>
          <DialogContent>
            <Stack spacing={2}>
              <Alert severity="info" sx={{ borderRadius: '10px', fontSize: '0.82rem' }}>
                Profile photo & extended details (headline, bio, location, website, interests) are saved in this browser until backend profile-edit endpoints are added.
              </Alert>

              {/* Profile Photo Picker */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                sx={{
                  p: 1.75,
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'action.hover',
                }}
              >
                <UserAvatar
                  username={profile?.username || 'User'}
                  src={draft.avatarDataUrl || profile?.avatarUrl || null}
                  size={68}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.25 }}>
                    Profile photo
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                    JPG, PNG, WebP, or GIF up to 5 MB.
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    <input
                      ref={modalAvatarInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (file) handleAvatarFileSelected(file, false);
                      }}
                    />
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Camera size={14} />}
                      onClick={() => modalAvatarInputRef.current?.click()}
                    >
                      {draft.avatarDataUrl ? 'Change photo' : 'Upload photo'}
                    </Button>
                    {draft.avatarDataUrl && (
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        startIcon={<Trash2 size={14} />}
                        onClick={() => setDraft((prev) => ({ ...prev, avatarDataUrl: '' }))}
                      >
                        Remove
                      </Button>
                    )}
                  </Stack>
                  {avatarError && (
                    <Typography variant="caption" color="error.main" sx={{ display: 'block', mt: 0.75 }}>
                      {avatarError}
                    </Typography>
                  )}
                </Box>
              </Stack>
              <TextField
                label="Headline / Role"
                placeholder="e.g. Frontend Developer & Designer"
                value={draft.headline}
                onChange={(e) => setDraft((p) => ({ ...p, headline: e.target.value }))}
                fullWidth
              />
              <TextField
                label="Bio"
                placeholder="Tell the community a little about yourself"
                value={draft.bio}
                onChange={(e) => setDraft((p) => ({ ...p, bio: e.target.value }))}
                multiline
                minRows={3}
                fullWidth
              />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Location"
                  placeholder="City, Country"
                  value={draft.location}
                  onChange={(e) => setDraft((p) => ({ ...p, location: e.target.value }))}
                  fullWidth
                />
                <TextField
                  label="Website"
                  placeholder="https://yoursite.com"
                  value={draft.website}
                  onChange={(e) => setDraft((p) => ({ ...p, website: e.target.value }))}
                  fullWidth
                />
              </Stack>
              <TextField
                label="Interests (comma-separated)"
                placeholder="React, Photography, Travel, Design"
                value={draft.interests}
                onChange={(e) => setDraft((p) => ({ ...p, interests: e.target.value }))}
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button variant="outlined" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: 'var(--app-primary)', '&:hover': { bgcolor: 'var(--app-primary-strong)' } }}>
              Save changes
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <ImageViewerModal
        open={Boolean(viewerSrc)}
        src={viewerSrc}
        alt="Profile gallery image"
        onClose={() => setViewerSrc(null)}
      />
    </AppShell>
  );
}
