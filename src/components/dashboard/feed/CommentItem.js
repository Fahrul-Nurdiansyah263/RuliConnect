'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import NextImage from 'next/image';
import DeleteModal from './DeleteModal';

/**
 * Satu baris komentar dengan bubble style + tombol hapus.
 *
 * @param {object}   props
 * @param {object}   props.comment      - Data komentar (id, content, created_at, profiles)
 * @param {object}   props.currentUser  - Data user yang sedang login
 * @param {Function} props.onDelete     - Handler hapus komentar (commentId) => void
 */
export default function CommentItem({ comment, currentUser, onDelete }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isOwner = comment.profiles?.id === currentUser?.id;

  const handleConfirmDelete = () => {
    setShowDeleteModal(false);
    onDelete(comment.id);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        className={`flex gap-2.5 group/comment ${comment._optimistic ? 'opacity-60' : ''}`}
      >
        {/* Avatar */}
        {comment.profiles?.avatar_url ? (
          <NextImage
            src={comment.profiles.avatar_url}
            alt={comment.profiles?.username || 'avatar'}
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-white/10 shrink-0 mt-0.5"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[9px] font-heading font-bold text-[#3b82f6] shrink-0 mt-0.5">
            {comment.profiles?.username?.slice(0, 2).toUpperCase() || 'AN'}
          </div>
        )}

        {/* Bubble + timestamp */}
        <div className="flex-1 min-w-0">
          <div className="bg-white/5 rounded-xl rounded-tl-none px-3 py-2 relative">
            <p className="text-[11px] font-bold text-zinc-300 mb-0.5">
              {comment.profiles?.full_name || comment.profiles?.username || 'Anonim'}
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed break-words pr-6">
              {comment.content}
            </p>

            {/* Tombol hapus — hanya tampil untuk pemilik komentar */}
            {isOwner && !comment._optimistic && (
              <button
                onClick={() => setShowDeleteModal(true)}
                title="Hapus komentar"
                className="absolute right-2 top-2 p-1 rounded-lg text-zinc-700 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover/comment:opacity-100"
              >
                <Trash2 size={11} />
              </button>
            )}
          </div>

          <p className="text-[10px] text-zinc-700 mt-1 ml-1">
            {new Date(
              comment.created_at.endsWith('Z') || comment.created_at.includes('+')
                ? comment.created_at
                : comment.created_at.replace(' ', 'T') + 'Z'
            ).toLocaleString('id-ID', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
              timeZone: 'Asia/Jakarta',
            })}
          </p>
        </div>
      </motion.div>

      {/* Modal konfirmasi hapus komentar */}
      <DeleteModal
        isOpen={showDeleteModal}
        title="Hapus Komentar?"
        description="Komentar ini akan dihapus permanen dan tidak bisa dikembalikan."
        preview={comment.content}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
}
