// components/ProfileView.jsx
"use client";

import NextImage from "next/image";
import { useFollow } from "@/hooks/useFollow";
import { useState } from "react";
import { motion } from "framer-motion";
import { UserCheck, UserPlus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";


export default function ProfileView({ profile, posts }) {
  const { user } = useAuth();
  const currentUserId = user?.id;

  const { isFollowing, followersCount, followingCount, toggle, loading } =
    useFollow(currentUserId, profile.id);

  const [hovered, setHovered] = useState(false);

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 space-y-6">
      {/* Header Profile */}
      <div className="bg-[#18181b] border border-white/5 rounded-2xl p-6 flex items-center gap-4">
        {profile.avatar_url ? (
          <NextImage
            src={profile.avatar_url}
            alt={profile.username}
            width={72}
            height={72}
            className="rounded-full object-cover border border-white/10"
          />
        ) : (
          <div className="w-[72px] h-[72px] rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-lg font-bold text-[#3b82f6]">
            {profile.username?.slice(0, 2).toUpperCase()}
          </div>
        )}

        <div className="flex-1">
          <p className="text-white font-bold text-lg">
            {profile.full_name || profile.username}
          </p>
          <p className="text-zinc-500 text-sm">@{profile.username}</p>
          {profile.bio && (
            <p className="text-zinc-400 text-sm mt-1">{profile.bio}</p>
          )}

          <div className="flex gap-3 mt-1">
            <span className="text-[10px] text-zinc-700">
              <span className="text-zinc-400 font-bold">{followersCount}</span>{" "}
              followers
            </span>
            <span className="text-[10px] text-zinc-700">
              <span className="text-zinc-400 font-bold">{followingCount}</span>{" "}
              following
            </span>
          </div>
          {loading ? (
            <div className="h-6 w-16 rounded-full bg-zinc-800 animate-pulse" />
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggle}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className={`flex items-center gap-1.5 mt-3 font-bold cursor-pointer rounded-full px-3 py-1 text-[10px] transition-all duration-200 ${isFollowing
                ? hovered
                  ? "bg-red-500/10 text-red-400 border border-red-500/30"
                  : "bg-white/5 text-zinc-400 border border-white/10"
                : "bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500"
                }`}
            >
              {isFollowing ? (
                <>
                  <UserCheck size={11} />
                  {hovered ? "Unfollow" : "Following"}
                </>
              ) : (
                <>
                  <UserPlus size={11} />
                  Follow
                </>
              )}
            </motion.button>
          )}
        </div>
      </div>

      {/* Daftar Post */}
      <div className="space-y-4">
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
          Postingan · {posts.length}
        </p>
        {posts.length === 0 && (
          <p className="text-zinc-600 text-sm text-center py-8">
            Belum ada postingan.
          </p>
        )}
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-[#18181b] border border-white/5 rounded-2xl p-5 space-y-2"
          >
            <p className="text-sm text-zinc-300 leading-relaxed">
              {post.content}
            </p>
            <p className="text-[10px] text-zinc-600">
              {new Date(post.created_at).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Jakarta",
              })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
