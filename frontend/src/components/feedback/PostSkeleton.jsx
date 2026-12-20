import { Box, Paper, Skeleton, Stack } from '@mui/material';

export function PostSkeleton({ withImage = false }) {
  return (
    <Paper sx={{ p: { xs: 2, sm: 2.25 }, borderRadius: '16px' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.75 }}>
        <Skeleton variant="circular" width={42} height={42} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="32%" height={20} />
          <Skeleton variant="text" width="18%" height={15} />
        </Box>
        <Skeleton variant="circular" width={28} height={28} />
      </Stack>

      <Stack spacing={0.75} sx={{ mb: withImage ? 1.75 : 2 }}>
        <Skeleton variant="text" width="96%" height={18} />
        <Skeleton variant="text" width="82%" height={18} />
      </Stack>

      {withImage && (
        <Skeleton
          variant="rounded"
          width="100%"
          height={240}
          sx={{ borderRadius: 3, mb: 1.75 }}
        />
      )}

      <Stack direction="row" spacing={2}>
        <Skeleton variant="rounded" width={72} height={32} sx={{ borderRadius: 99 }} />
        <Skeleton variant="rounded" width={82} height={32} sx={{ borderRadius: 99 }} />
        <Skeleton variant="rounded" width={68} height={32} sx={{ borderRadius: 99 }} />
      </Stack>
    </Paper>
  );
}

export function FeedSkeletonList({ count = 3 }) {
  return (
    <Stack spacing={2}>
      {Array.from({ length: count }).map((_, index) => (
        <PostSkeleton key={index} withImage={index === 0} />
      ))}
    </Stack>
  );
}
