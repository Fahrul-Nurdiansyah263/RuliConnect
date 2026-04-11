'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Trash2, ChevronUp } from 'lucide-react';
import NextImage from 'next/image';
import CommentPanel from './CommentPanel';
import DeleteModal from './DeleteModal';
import FollowButton from '../FollowButton';
import Link from 'next/link';

/**
 * Kartu satu postingan — header, konten, gambar, actions, panel komentar.
 *
 * @param {object}   props
 * @param {object}   props.post              - Data post
 * @param {object}   props.currentUser       - Data user yang sedang login
 * @param {Function} props.onLike            - Handler like/unlike (post) => void
 * @param {Function} props.onDelete          - Handler hapus post (post) => void
 * @param {boolean}  props.isCommentOpen     - Apakah panel komentar terbuka
 * @param {Function} props.onToggleComments  - Toggle panel komentar (postId) => void
 * @param {Array}    props.comments          - Daftar komentar untuk post ini
 * @param {boolean}  props.loadingComments   - Sedang memuat komentar
 * @param {string}   props.commentInput      - Nilai input komentar baru
 * @param {boolean}  props.submittingComment - Sedang kirim komentar
 * @param {Function} props.onCommentChange   - Handler perubahan input komentar
 * @param {Function} props.onSubmitComment   - Handler kirim komentar (postId) => void
 * @param {Function} props.onDeleteComment   - Handler hapus komentar (commentId, postId) => void
 */
export default function PostCard({
  post,
  currentUser,
  onLike,
  onDelete,
  isCommentOpen,
  onToggleComments,
  comments,
  loadingComments,
  commentInput,
  submittingComment,
  onCommentChange,
  onSubmitComment,
  onDeleteComment,
}) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isOwner = post.profiles?.id === currentUser?.id;
  const likedByMe = post.likes?.some((l) => l.user_id === currentUser?.id);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#18181b] border border-white/5 rounded-2xl overflow-hidden group/post"
      >
        {/* ── Post Body ── */}
        <div className="p-5 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3 justify-between">
            <div className="flex gap-2">
              {post.profiles?.avatar_url ? (
                <NextImage
                  src={post.profiles.avatar_url}
                  alt={post.profiles?.username || 'avatar'}
                  width={36}
                  height={36}
                  unoptimized 
                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[10px] font-heading font-bold text-[#3b82f6]">
                  {post.profiles?.username?.slice(0, 2).toUpperCase() || 'AN'}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <Link href={`/profile/${post.profiles?.username}`}>
                    <p className="text-xs font-bold text-zinc-300">
                      {post.profiles?.full_name || post.profiles?.username || 'Anonim'}
                    </p>
                  </Link>
                  <FollowButton
                    currentUserId={currentUser?.id}
                    targetUserId={post.profiles?.id}
                    size="sm"
                  />
                </div>
                <p className="text-[10px] text-zinc-600">
                  @{post.profiles?.username} ·{' '}
                  {new Date(
                    post.created_at.endsWith('Z') || post.created_at.includes('+')
                      ? post.created_at
                      : post.created_at.replace(' ', 'T') + 'Z'
                  ).toLocaleString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'Asia/Jakarta',
                  })}
                </p>
              </div>
            </div>

            {/* Tombol hapus post — hanya untuk pemilik */}
            {isOwner && (
              <button
                onClick={() => setShowDeleteModal(true)}
                title="Hapus postingan"
                className="ml-auto p-2 rounded-xl cursor-pointer text-zinc-700 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover/post:opacity-100"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          {/* Konten */}
          <p className="text-sm text-zinc-300 leading-relaxed">{post.content}</p>

          {/* Gambar */}
          {post.image_url && (
            <NextImage
              src={post.image_url}
              alt="post"
              width={800}
              priority
              height={400}
              className="w-full rounded-xl object-cover max-h-72 border border-white/5"
            />
          )}

          {/* Actions: like + komentar */}
          <div className="flex items-center gap-4 pt-2 border-t border-white/5">
            {/* Like */}
            <button
              onClick={() => onLike(post)}
              className="flex items-center cursor-pointer gap-2 text-zinc-600 hover:text-red-400 transition-all text-xs font-bold"
            >
              <Heart
                size={15}
                className={likedByMe ? 'text-red-500 fill-red-500' : ''}
              />
              {post.likes?.length || 0}
            </button>

            {/* Toggle Komentar */}
            <button
              onClick={() => onToggleComments(post.id)}
              className={`flex items-center gap-1.5 transition-all text-xs font-bold cursor-pointer ${
                isCommentOpen ? 'text-[#3b82f6]' : 'text-zinc-600 hover:text-[#3b82f6]'
              }`}
            >
              <MessageCircle
                size={15}
                className={isCommentOpen ? 'fill-[#3b82f6]/20' : ''}
              />
              {post.comments?.length || 0}
              {isCommentOpen && <ChevronUp size={12} />}
            </button>
          </div>
        </div>

        {/* ── Panel Komentar (animasi slide-down) ── */}
        <AnimatePresence>
          {isCommentOpen && (
            <motion.div
              key={`comments-${post.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-white/5"
            >
              <CommentPanel
                postId={post.id}
                comments={comments}
                loading={loadingComments}
                currentUser={currentUser}
                inputValue={commentInput}
                submitting={submittingComment}
                onInputChange={onCommentChange}
                onSubmit={onSubmitComment}
                onDeleteComment={onDeleteComment}
                focusInput={isCommentOpen}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Modal konfirmasi hapus post */}
      <DeleteModal
        isOpen={showDeleteModal}
        title="Hapus Postingan?"
        description="Postingan ini akan dihapus permanen dan tidak bisa dikembalikan."
        preview={post.content}
        onConfirm={() => {
          setShowDeleteModal(false);
          onDelete(post);
        }}
        onCancel={() => setShowDeleteModal(false)}
      />
    </>
  );
}
