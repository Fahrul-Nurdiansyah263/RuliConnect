'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import NextImage from 'next/image';
import Image from 'next/image';

export default function ProfileTab({ user, profile, initials }) {
  const router = useRouter();
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;
    Promise.all([
      supabase.from('follows').select('id', { count: 'exact', head: true }).eq('following_id', user.id),
      supabase.from('follows').select('id', { count: 'exact', head: true }).eq('follower_id', user.id),
    ]).then(([followers, following]) => {
      setFollowersCount(followers.count ?? 0);
      setFollowingCount(following.count ?? 0);
    });
  }, [user?.id]);

  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center py-20 space-y-6"
    >
      {profile.avatar_url && (
                  <Image
                    src={profile.avatar_url}
                    alt="post"
                    className=" rounded-full object-cover w-50 h-50 border border-white/5"
                  />
                )}
      <div className="text-center space-y-1">
        <p className="font-heading font-extrabold uppercase italic text-xl">{profile?.username || 'Pengguna'}</p>
        <p className="font-heading font-extrabold text-xl">{profile?.bio}</p>
        <p className="text-zinc-500 text-xs">{user?.email}</p>
      </div>

      {/* Followers & Following */}
      <div className="flex gap-8">
        <div className="text-center">
          <p className="text-xl font-heading font-extrabold text-white">{followersCount}</p>
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mt-0.5">Followers</p>
        </div>
        <div className="w-px bg-white/5" />
        <div className="text-center">
          <p className="text-xl font-heading font-extrabold text-white">{followingCount}</p>
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mt-0.5">Following</p>
        </div>
      </div>

      <button
        onClick={() => router.push('/profile')}
        className="bg-[#3b82f6] text-white cursor-pointer px-8 py-4 rounded-full font-heading font-extrabold text-xs uppercase italic tracking-widest hover:scale-105 transition-all"
      >
        Kelola Profil →
      </button>
    </motion.div>
  );
}