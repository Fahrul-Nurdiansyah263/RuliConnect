'use client';

import { useRef, useState } from 'react';
import { Ghost, ImagePlus, X } from 'lucide-react';
import Image from 'next/image';

/**
 * Form compose untuk membuat postingan baru.
 *
 * @param {object}   props
 * @param {string}   props.value        - Isi textarea
 * @param {Function} props.onChange     - Handler perubahan textarea (value) => void
 * @param {boolean}  props.posting      - Sedang menyimpan post
 * @param {Function} props.onSubmit     - Handler klik tombol post (imageFile) => void
 */
export default function ComposeBox({ value, onChange, posting, onSubmit }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran gambar maksimal 5MB!');
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    // reset input file supaya bisa pilih file yang sama lagi
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = () => {
    onSubmit(imageFile); // kirim imageFile ke FeedTab
    // reset state setelah submit
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-[#18181b] border border-white/5 p-6 rounded-[2.5rem] shadow-xl">
      <div className="flex gap-4">
        {/* Avatar placeholder */}
        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
          <Ghost size={24} className="text-zinc-600" />
        </div>

        <div className="flex-1 space-y-4">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Bagi cerita jujurmu... (Terlindungi secara End-to-End)"
            className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-lg font-medium placeholder:text-zinc-800 resize-none h-24"
          />

          {/* Preview gambar yang dipilih */}
          {imagePreview && (
            <div className="relative w-fit">
              <Image
                src={imagePreview}
                alt="preview"
                className="max-h-48 rounded-2xl object-cover border border-white/10"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-black/60 hover:bg-red-500 text-white p-1.5 rounded-full transition"
              >
                <X size={12} />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-white/5">
            {/* Tombol upload gambar */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="compose-image-input"
              />
              <label
                htmlFor="compose-image-input"
                className="flex items-center gap-2 text-zinc-600 hover:text-[#3b82f6] transition cursor-pointer text-xs font-bold"
              >
                <ImagePlus size={18} />
                Tambah Gambar
              </label>
            </div>

            <button
              onClick={handleSubmit}
              disabled={posting || !value.trim()}
              className="bg-[#3b82f6] text-white px-8 py-3 cursor-pointer rounded-full font-heading font-black text-xs uppercase italic tracking-widest shadow-lg shadow-blue-500/20 hover:scale-105 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {posting ? 'Menyimpan...' : 'Post Cerita'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}