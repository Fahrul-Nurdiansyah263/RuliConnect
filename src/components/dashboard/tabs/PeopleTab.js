'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, UserPlus, UserCheck } from 'lucide-react';
import NextImage from 'next/image';
import { supabase } from '@/lib/supabase';
import { useFollow } from '@/hooks/useFollow';


function PersonRow({ person, currentUserId }) {
  const { isFollowing, followersCount, followingCount, toggle, loading } = useFollow(
    currentUserId,
    person.id
  );
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#18181b] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 transition-all"
    >
      {/* Avatar */}
      {person.avatar_url ? (
        <NextImage
          src={person.avatar_url}
          alt={person.username || 'avatar'}
          width={44}
          height={44}
          className="w-11 h-11 rounded-full object-cover border border-white/10 shrink-0"
        />
      ) : (
        <div className="w-11 h-11 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-sm font-heading font-bold text-[#3b82f6] shrink-0">
          {person.username?.slice(0, 2).toUpperCase() || 'AN'}
        </div>
      )}

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-zinc-200 truncate">
          {person.full_name || person.username}
        </p>
        <p className="text-[11px] text-zinc-600 truncate">
          @{person.username}
          {person.bio && <span className="text-zinc-700"> · {person.bio}</span>}
        </p>
        {/* Count dari useFollow — langsung reaktif */}
        <div className="flex gap-3 mt-1">
          <span className="text-[10px] text-zinc-700">
            <span className="text-zinc-400 font-bold">{followersCount}</span>{' '}followers
          </span>
          <span className="text-[10px] text-zinc-700">
            <span className="text-zinc-400 font-bold">{followingCount}</span>{' '}following
          </span>
        </div>
      </div>

      {/* Follow button */}
      {loading ? (
        <div className="h-6 w-16 rounded-full bg-zinc-800 animate-pulse" />
      ) : (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`flex items-center gap-1.5 font-bold cursor-pointer rounded-full px-3 py-1 text-[10px] transition-all duration-200 ${
            isFollowing
              ? hovered
                ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                : 'bg-white/5 text-zinc-400 border border-white/10'
              : 'bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500'
          }`}
        >
          {isFollowing ? (
            <><UserCheck size={11} />{hovered ? 'Unfollow' : 'Following'}</>
          ) : (
            <><UserPlus size={11} />Follow</>
          )}
        </motion.button>
      )}
    </motion.div>
  );
}

/**
 * Tab "Temukan Koneksi" — daftar semua user beserta tombol Follow/Unfollow.
 */
export default function PeopleTab({ currentUser }) {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPeople = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url, bio')
        .neq('id', currentUser?.id)
        .order('username');

      if (data) setPeople(data);
      setLoading(false);
    };

    fetchPeople();
  }, [currentUser?.id]);

  const filtered = people.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.username?.toLowerCase().includes(q) ||
      p.full_name?.toLowerCase().includes(q)
    );
  });

  return (
    <motion.div
      key="people"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-extrabold uppercase italic text-lg tracking-tight">
            Temukan Koneksi
          </h2>
          <p className="text-zinc-600 text-xs mt-0.5">
            {people.length} user terdaftar
          </p>
        </div>
        <Users size={20} className="text-zinc-700" />
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari username atau nama..."
          className="w-full bg-[#18181b] border border-white/5 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#3b82f6]/40 transition-all"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-[#18181b] border border-white/5 rounded-2xl p-4 flex items-center gap-4 animate-pulse">
              <div className="w-11 h-11 rounded-full bg-zinc-800 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-zinc-800 rounded w-32" />
                <div className="h-2 bg-zinc-800 rounded w-20" />
              </div>
              <div className="h-7 w-20 bg-zinc-800 rounded-full" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center opacity-30 space-y-3">
          <Users size={40} className="mx-auto text-zinc-700" />
          <p className="text-xs font-bold uppercase tracking-widest">
            {search ? 'Tidak ditemukan' : 'Belum ada user lain'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((person) => (
            <PersonRow
              key={person.id}
              person={person}
              currentUserId={currentUser?.id}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
