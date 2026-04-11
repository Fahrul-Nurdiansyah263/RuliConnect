'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';

/**
 * Modal konfirmasi hapus yang reusable.
 * @param {object}   props
 * @param {boolean}  props.isOpen      - Apakah modal ditampilkan
 * @param {string}   props.title       - Judul modal
 * @param {string}   props.description - Deskripsi peringatan
 * @param {string}   [props.preview]   - Pratinjau konten yang akan dihapus
 * @param {Function} props.onConfirm   - Handler tombol konfirmasi
 * @param {Function} props.onCancel    - Handler tombol batal / klik backdrop
 */
export default function DeleteModal({ isOpen, title, description, preview, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="delete-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(0,0,0,0.6)' }}
          onClick={onCancel}
        >
          <motion.div
            key="delete-modal-card"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-[#18181b] border border-white/10 rounded-3xl p-8 max-w-sm w-full shadow-2xl shadow-black/80"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
              <Trash2 size={26} className="text-red-400" />
            </div>

            {/* Teks */}
            <h2 className="text-center text-lg font-heading font-extrabold uppercase italic tracking-tight mb-2">
              {title}
            </h2>
            <p className="text-center text-xs text-zinc-500 font-bold leading-relaxed mb-8">
              {description}
            </p>

            {/* Pratinjau konten */}
            {preview && (
              <div className="bg-black/30 border border-white/5 rounded-xl px-4 py-3 mb-8">
                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{preview}</p>
              </div>
            )}

            {/* Tombol */}
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-400 text-xs font-heading font-extrabold uppercase italic tracking-widest transition-all"
              >
                Batal
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-400 text-white text-xs font-heading font-extrabold uppercase italic tracking-widest shadow-lg shadow-red-500/20 transition-all hover:scale-105 active:scale-95"
              >
                Ya, Hapus
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
