import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { postService } from '../../services/postService';
import { extractErrorMessage } from '../../utils/formatters';

function updatePostInPages(oldData, postId, updater) {
  if (!oldData?.pages) return oldData;
  return {
    ...oldData,
    pages: oldData.pages.map((page) => ({
      ...page,
      posts: page.posts.map((post) => (post.id === postId ? updater(post) : post)),
    })),
  };
}

export function useFeedQuery({ sort = 'latest', search = '', enabled = true } = {}) {
  return useInfiniteQuery({
    queryKey: ['posts', 'feed', { sort, search: search.trim() }],
    queryFn: ({ pageParam = null, signal }) =>
      postService.getPosts({ cursor: pageParam, sort, search }, signal),
    initialPageParam: null,
    getNextPageParam: (lastPage) => (lastPage?.hasMore ? lastPage.nextCursor : undefined),
    enabled,
    staleTime: 30_000,
  });
}

export function useCreatePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postService.createPost,
    onSuccess: (newPost) => {
      queryClient.setQueriesData({ queryKey: ['posts', 'feed', { sort: 'latest', search: '' }] }, (oldData) => {
        if (!oldData?.pages?.length) return oldData;
        const [first, ...rest] = oldData.pages;
        const alreadyExists = first.posts.some((p) => p.id === newPost.id);
        if (alreadyExists) return oldData;
        return {
          ...oldData,
          pages: [{ ...first, posts: [newPost, ...first.posts] }, ...rest],
        };
      });
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed'] });
      toast.success('Post published!');
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Failed to publish post. Your draft is saved.'));
    },
  });
}

export function useDeletePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postService.deletePost,
    onSuccess: (_data, postId) => {
      queryClient.setQueriesData({ queryKey: ['posts', 'feed'] }, (oldData) => {
        if (!oldData?.pages) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.filter((p) => p.id !== postId),
          })),
        };
      });
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('Post deleted.');
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Could not delete post.'));
    },
  });
}

export function useToggleLikeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, currentlyLiked }) =>
      currentlyLiked ? postService.unlikePost(postId) : postService.likePost(postId),
    onMutate: async ({ postId, currentlyLiked }) => {
      await queryClient.cancelQueries({ queryKey: ['posts'] });
      const previousFeeds = queryClient.getQueriesData({ queryKey: ['posts', 'feed'] });
      const previousUserPosts = queryClient.getQueriesData({ queryKey: ['users'] });

      const updater = (post) => {
        const nextLiked = !currentlyLiked;
        const nextCount = Math.max(0, post.likesCount + (nextLiked ? 1 : -1));
        return { ...post, isLiked: nextLiked, likesCount: nextCount };
      };

      queryClient.setQueriesData({ queryKey: ['posts', 'feed'] }, (oldData) =>
        updatePostInPages(oldData, postId, updater)
      );
      queryClient.setQueriesData({ queryKey: ['users'] }, (oldData) =>
        updatePostInPages(oldData, postId, updater)
      );

      return { previousFeeds, previousUserPosts };
    },
    onError: (error, _variables, context) => {
      if (context?.previousFeeds) {
        context.previousFeeds.forEach(([key, data]) => queryClient.setQueryData(key, data));
      }
      if (context?.previousUserPosts) {
        context.previousUserPosts.forEach(([key, data]) => queryClient.setQueryData(key, data));
      }
      toast.error(extractErrorMessage(error, 'Could not update like. Please try again.'));
    },
    onSuccess: (updatedPost, { postId }) => {
      if (updatedPost && typeof updatedPost.likesCount === 'number') {
        const sync = (post) => ({
          ...post,
          isLiked: updatedPost.isLiked,
          likesCount: updatedPost.likesCount,
        });
        queryClient.setQueriesData({ queryKey: ['posts', 'feed'] }, (oldData) =>
          updatePostInPages(oldData, postId, sync)
        );
        queryClient.setQueriesData({ queryKey: ['users', 'posts'] }, (oldData) =>
          updatePostInPages(oldData, postId, sync)
        );
      }
      queryClient.invalidateQueries({ queryKey: ['postLikes', postId] });
      queryClient.invalidateQueries({ queryKey: ['users', 'profile'] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed', { sort: 'most_liked' }] });
    },
  });
}

export function usePostLikesQuery(postId, open) {
  return useQuery({
    queryKey: ['postLikes', postId],
    queryFn: ({ signal }) => postService.getPostLikes(postId, signal),
    enabled: Boolean(postId && open),
    staleTime: 10_000,
  });
}

export function useCommentsQuery(postId, open) {
  return useQuery({
    queryKey: ['comments', postId],
    queryFn: ({ signal }) => postService.getComments(postId, signal),
    enabled: Boolean(postId && open),
    staleTime: 10_000,
  });
}

export function useCreateCommentMutation(postId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (text) => postService.createComment(postId, text),
    onSuccess: ({ comment, commentsCount }) => {
      queryClient.setQueryData(['comments', postId], (old = []) => [...old, comment]);

      queryClient.invalidateQueries({ queryKey: ['users', 'profile'] });
      queryClient.invalidateQueries({ queryKey: ['posts', 'feed', { sort: 'most_commented' }] });
      const syncCount = (post) => ({
        ...post,
        commentsCount: typeof commentsCount === 'number' ? commentsCount : post.commentsCount + 1,
      });

      queryClient.setQueriesData({ queryKey: ['posts', 'feed'] }, (oldData) =>
        updatePostInPages(oldData, postId, syncCount)
      );
      queryClient.setQueriesData({ queryKey: ['users'] }, (oldData) =>
        updatePostInPages(oldData, postId, syncCount)
      );
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Failed to post comment. Please retry.'));
    },
  });
}
