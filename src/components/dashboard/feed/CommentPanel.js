'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import NextImage from 'next/image';
import CommentItem from './CommentItem';

/**
 * Panel komentar yang muncul di bawah post.
 *
 * @param {object}   props
 * @param {string}   props.postId           - ID post
 * @param {Array}    props.comments         - Daftar komentar
 * @param {boolean}  props.loading          - Sedang memuat komentar
 * @param {object}   props.currentUser      - Data user yang sedang login
 * @param {string}   props.inputValue       - Nilai input komentar baru
 * @param {boolean}  props.submitting       - Sedang kirim komentar
 * @param {Function} props.onInputChange    - Handler perubahan input (value) => void
 * @param {Function} props.onSubmit         - Handler kirim komentar (postId) => void
 * @param {Function} props.onDeleteComment  - Handler hapus komentar (commentId, postId) => void
 * @param {boolean}  props.focusInput       - Trigger auto-focus input
 */
export default function CommentPanel({
  postId,
  comments,
  loading,
  currentUser,
  inputValue,
  submitting,
  onInputChange,
  onSubmit,
  onDeleteComment,
  focusInput,
}) {
  const inputRef = useRef(null);

  // Auto-focus saat panel baru dibuka
  if (focusInput && inputRef.current) {
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  return (
    <div className="px-5 py-4 space-y-4 bg-black/20">
      {/* ── Daftar Komentar ── */}
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-800">
        {loading && comments.length === 0 ? (
          <div className="flex justify-center py-4">
            <div className="w-5 h-5 border-2 border-zinc-700 border-t-[#3b82f6] rounded-full animate-spin" />
          </div>
        ) : comments.length === 0 ? (
          <p className="text-center text-[11px] text-zinc-700 font-bold py-3">
            Belum ada komentar. Jadilah yang pertama!
          </p>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUser={currentUser}
              onDelete={(commentId) => onDeleteComment(commentId, postId)}
            />
          ))
        )}
      </div>

      {/* ── Input Komentar Baru ── */}
      <div className="flex gap-2 items-center pt-2 border-t border-white/5">
        {/* Avatar user saat ini */}
        {currentUser?.user_metadata?.avatar_url ? (
          <NextImage
            src={currentUser.user_metadata.avatar_url}
            alt="me"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-white/10 shrink-0"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[9px] font-heading font-bold text-[#3b82f6] shrink-0">
            {(currentUser?.user_metadata?.username || currentUser?.email || 'U')
              .slice(0, 2)
              .toUpperCase()}
          </div>
        )}

        <div className="flex-1 flex gap-2 bg-white/5 border border-white/8 rounded-2xl px-3 py-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && inputValue.trim()) {
                e.preventDefault();
                onSubmit(postId);
              }
            }}
            placeholder="Tulis komentar..."
            disabled={submitting}
            className="flex-1 bg-transparent text-xs text-zinc-300 placeholder:text-zinc-700 focus:outline-none disabled:opacity-50"
          />
          <button
            onClick={() => onSubmit(postId)}
            disabled={!inputValue.trim() || submitting}
            title="Kirim komentar"
            className="text-[#3b82f6] hover:text-blue-400 transition-all disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
