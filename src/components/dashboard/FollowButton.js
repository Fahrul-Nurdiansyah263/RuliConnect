'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, UserCheck } from 'lucide-react';
import { useFollow } from '@/hooks/useFollow';

/**
 * Tombol Follow/Unfollow siap pakai.
 *
 * @param {string}  currentUserId  - ID user yang sedang login
 * @param {string}  targetUserId   - ID user yang mau di-follow
 * @param {string}  [size]         - 'sm' | 'md' (default: 'sm')
 */
export default function FollowButton({ currentUserId, targetUserId, size = 'sm' }) {
  const { isFollowing, toggle, loading } = useFollow(currentUserId, targetUserId);
  const [hovered, setHovered] = useState(false);

  // Jangan tampilkan tombol untuk diri sendiri
  if (!currentUserId || !targetUserId || currentUserId === targetUserId) return null;
  if (loading) return (
    <div className={`rounded-full bg-white/5 animate-pulse ${size === 'md' ? 'h-9 w-24' : 'h-6 w-16'}`} />
  );

  const isMd = size === 'md';

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={(e) => { e.stopPropagation(); toggle(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`flex items-center gap-1.5 font-bold cursor-pointer rounded-full transition-all duration-200 ${
        isMd ? 'px-5 py-2 text-xs' : 'px-3 py-1 text-[10px]'
      } ${
        isFollowing
          ? hovered
            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
            : 'bg-white/5 text-zinc-400 border border-white/10'
          : 'bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500'
      }`}
    >
      {isFollowing ? (
        <>
          <UserCheck size={isMd ? 13 : 11} />
          {hovered ? 'Unfollow' : 'Following'}
        </>
      ) : (
        <>
          <UserPlus size={isMd ? 13 : 11} />
          Follow
        </>
      )}
    </motion.button>
  );
}
