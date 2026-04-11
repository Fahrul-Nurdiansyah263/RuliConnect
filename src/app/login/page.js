"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Lock, Mail, ShieldAlert } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { GiPyromaniac } from "react-icons/gi";

const App = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // Cek apakah user sudah login
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.push('/dashboard');
    });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      // Redirect ke dashboard setelah login berhasil
      router.push('/dashboard');
    } catch (err) {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e4e4e7] flex items-center justify-center p-6 relative overflow-hidden antialiased">

      {/* Noise Texture Layer */}
      <div className="noise-overlay"></div>

      {/* Decorative Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3b82f6]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-[#18181b] border border-white/5 p-10 md:p-14 rounded-[3.5rem] shadow-2xl shadow-black/80">
          
          {/* Logo & Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-8 group cursor-pointer">
              <div className="w-14 h-14 bg-[#3b82f6] rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <GiPyromaniac className="text-white w-7 h-7" />
              </div>
              <span className="text-2xl font-heading font-extrabold tracking-tighter uppercase italic">ruli.conn</span>
            </div>
            
            <h1 className="text-3xl font-heading font-extrabold uppercase italic tracking-tight leading-tight">
              MASUK KE <br /> <span className="text-[#3b82f6]">BENTENG PRIVASI.</span>
            </h1>
            <p className="text-zinc-500 font-bold text-[10px] mt-4 uppercase tracking-[0.2em]">
              Satu-satunya ruang digital yang benar-benar menghormatimu.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wide px-5 py-4 rounded-2xl mb-6 text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-8">
            {/* Input Email */}
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Identitas Aman (Email)
              </label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-[#3b82f6] transition-colors" />
                <input
                  type="email"
                  placeholder="user@ruli.secure"
                  required
                  suppressHydrationWarning  
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-black/40 border border-white/5 text-white placeholder-zinc-800 focus:outline-none focus:border-[#3b82f6]/40 focus:ring-4 focus:ring-[#3b82f6]/5 transition-all font-medium"
                  value={form.email}
                  onChange={(e) => { setForm({ ...form, email: e.target.value }); setError(''); }}
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-3">
              <div className="flex justify-between items-center ml-2">
                <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600">
                  Kunci Enkripsi (Password)
                </label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-[#3b82f6] transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••••••"
                  required
                  suppressHydrationWarning  
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-black/40 border border-white/5 text-white placeholder-zinc-800 focus:outline-none focus:border-[#3b82f6]/40 focus:ring-4 focus:ring-[#3b82f6]/5 transition-all font-medium"
                  value={form.password}
                  onChange={(e) => { setForm({ ...form, password: e.target.value }); setError(''); }}
                />
              </div>
            </div>

            {/* Tombol Login */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-6 rounded-full bg-[#3b82f6] text-white font-heading font-extrabold text-sm uppercase italic tracking-widest shadow-xl shadow-blue-600/10 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  BUKA AKSES AMAN <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

          {/* Navigasi Footer */}
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-wide">
              Belum terproteksi?{" "}
              <Link
                href="/register"
                className="text-white hover:text-[#3b82f6] transition-colors underline decoration-[#3b82f6] decoration-2 underline-offset-4"
              >
                Buat Akun Baru
              </Link>
            </p>
          </div>
        </div>

        {/* Brand Guarantees Section */}
        <div className="mt-12 grid grid-cols-2 gap-6 px-4">
          <div className="flex flex-col items-center gap-2 text-center">
             <ShieldAlert size={16} className="text-[#3b82f6] opacity-40" />
             <p className="text-[9px] font-extrabold uppercase text-zinc-700 tracking-[0.2em] leading-tight">Tanpa Mata-Mata <br/> Perusahaan</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
             <Lock size={16} className="text-[#3b82f6] opacity-40" />
             <p className="text-[9px] font-extrabold uppercase text-zinc-700 tracking-[0.2em] leading-tight">Enkripsi <br/> End-to-End</p>
          </div>
        </div>

        <div className="mt-10 flex justify-center items-center gap-2 text-[8px] font-heading font-extrabold uppercase text-zinc-800 tracking-[0.4em]">
          <span>Verifikasi Manusia</span>
          <div className="w-1 h-1 bg-zinc-800 rounded-full"></div>
          <span>Server Independen</span>
        </div>
      </motion.div>
    </div>
  );
};

export default App;