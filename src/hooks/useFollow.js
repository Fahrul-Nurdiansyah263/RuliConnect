'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useFollow(currentUserId, targetUserId) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const isReady = Boolean(currentUserId && targetUserId);

  useEffect(() => {
    if (!isReady) return;

    let ignore = false;

    const fetchStatus = async () => {
      const [followCheck, followers, following] = await Promise.all([
        supabase
          .from('follows')
          .select('id')
          .eq('follower_id', currentUserId)
          .eq('following_id', targetUserId)
          .maybeSingle(),
        supabase
          .from('follows')
          .select('id', { count: 'exact', head: true })
          .eq('following_id', targetUserId),
        supabase
          .from('follows')
          .select('id', { count: 'exact', head: true })
          .eq('follower_id', targetUserId),
      ]);

      if (!ignore) {
        setIsFollowing(!!followCheck.data);
        setFollowersCount(followers.count ?? 0);
        setFollowingCount(following.count ?? 0);
        setLoading(false);
      }
    };

    fetchStatus();

    return () => { ignore = true; };
  }, [isReady, currentUserId, targetUserId]);

  const toggle = async () => {
    if (!currentUserId || !targetUserId || currentUserId === targetUserId) return;

    const wasFollowing = isFollowing;

    setIsFollowing(!wasFollowing);
    setFollowersCount((prev) => (wasFollowing ? prev - 1 : prev + 1));

    if (wasFollowing) {
      const { error } = await supabase
        .from('follows')
        .delete()
        .eq('follower_id', currentUserId)
        .eq('following_id', targetUserId);
      if (error) {
        console.error('[Unfollow]', error.message);
        setIsFollowing(wasFollowing);
        setFollowersCount((prev) => prev + 1);
      }
    } else {
      const { error } = await supabase
        .from('follows')
        .insert({ follower_id: currentUserId, following_id: targetUserId });
      if (error) {
        console.error('[Follow]', error.message);
        setIsFollowing(wasFollowing);
        setFollowersCount((prev) => prev - 1);
      }
    }
  };

  const resolvedLoading = isReady ? loading : false;

  return { isFollowing, followersCount, followingCount, toggle, loading: resolvedLoading };
}