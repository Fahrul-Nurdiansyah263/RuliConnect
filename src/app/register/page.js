"use client";

import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Mail,
  User,
  ShieldAlert,
  HeartHandshake,
  Eye,
  EyeOff,
  ShieldHalf,
} from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.push("/dashboard");
    });
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    // Validasi dulu sebelum request ke Supabase
    if (!form.username || !form.email || !form.password) {
      setError("Isi semua field!");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(form.username)) {
      setError("Username hanya boleh huruf, angka, dan underscore");
      return;
    }

    if (form.password.length < 8) {
      setError("Password minimal 8 karakter");
      return;
    }

    setLoading(true);

    try {
      // 1. Register ke Supabase Auth
      const { data, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      const user = data.user || data.session?.user;

      // 2. Simpan ke tabel profiles
      if (user) {
        const { error: profileError } = await supabase.from("profiles").upsert([
          {
            id: user.id,
            username: form.username,
          },
        ]);

        if (profileError) {
          setError(profileError.message);
          return;
        }
      }
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e4e4e7] flex items-center justify-center p-6 relative overflow-hidden antialiased font-sans">
      {/* Noise Texture Layer */}
      <div className="noise-overlay"></div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#3b82f6]/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#3b82f6]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="bg-[#18181b] border border-white/5 p-10 md:p-14 rounded-[3.5rem] shadow-2xl shadow-black/80">
          {/* Brand & Header Section */}
          <div className="text-center mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-8 group"
            >
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-14 h-14 bg-[#3b82f6] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 transition-transform"
              >
                <ShieldCheck className="text-white w-7 h-7" />
              </motion.div>
              <span className="text-2xl font-heading font-extrabold tracking-tighter uppercase italic">
                ruli.conn
              </span>
            </Link>

            <h1 className="text-3xl md:text-4xl font-heading font-extrabold uppercase italic tracking-tight leading-none mb-4">
              AMANKAN <br />{" "}
              <span className="text-[#3b82f6]">IDENTITASMU.</span>
            </h1>
            <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.2em]">
              Media sosial tanpa intelijen komersial.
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

          <form onSubmit={handleRegister} className="space-y-6">
            {/* Input Nama Pengguna (Anonimitas) */}
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Pseudonym (Username)
              </label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-[#3b82f6] transition-colors" />
                <input
                  type="text"
                  placeholder="ruli_ghost"
                  required
                  suppressHydrationWarning
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-black/40 border border-white/5 text-white placeholder-zinc-800 focus:outline-none focus:border-[#3b82f6]/40 focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-medium"
                  value={form.username}
                  onChange={(e) => {
                    setForm({ ...form, username: e.target.value });
                    setError("");
                  }}
                />
              </div>
            </div>

            {/* Input Email (Privasi) */}
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Email Pribadi
              </label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-[#3b82f6] transition-colors" />
                <input
                  type="email"
                  placeholder="anda@proton.me"
                  required
                  suppressHydrationWarning
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-black/40 border border-white/5 text-white placeholder-zinc-800 focus:outline-none focus:border-[#3b82f6]/40 focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-medium"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setError("");
                  }}
                />
              </div>
            </div>

            {/* Input Password (Enkripsi) */}
            <div className="space-y-3">
              <label className="text-[10px] font-heading font-extrabold uppercase tracking-[0.2em] text-zinc-600 ml-2">
                Kunci Akses (Password)
              </label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700 group-focus-within:text-[#3b82f6] transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  required
                  suppressHydrationWarning
                  className="w-full pl-14 pr-14 py-5 rounded-2xl bg-black/40 border border-white/5 text-white placeholder-zinc-800 focus:outline-none focus:border-[#3b82f6]/40 focus:ring-4 focus:ring-[#3b82f6]/10 transition-all font-medium"
                  value={form.password}
                  onChange={(e) => {
                    setForm({ ...form, password: e.target.value });
                    setError("");
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  suppressHydrationWarning
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              suppressHydrationWarning
              className="w-full py-6 rounded-full bg-[#3b82f6] text-white font-heading font-extrabold text-sm uppercase italic tracking-widest shadow-xl shadow-blue-600/10 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 mt-6"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  BUAT AKUN AMAN <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-wide">
              Sudah dalam perlindungan?{" "}
              <Link
                href="/login"
                className="text-white hover:text-[#3b82f6] transition-colors underline decoration-[#3b82f6] decoration-2 underline-offset-4"
              >
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>

        {/* Security Guarantees */}
        <div className="mt-12 grid grid-cols-3 gap-6 px-4">
          <div className="flex flex-col items-center gap-2 text-center group cursor-help">
            <ShieldAlert
              size={16}
              className="text-[#3b82f6] opacity-30 group-hover:opacity-100 transition-opacity"
            />
            <p className="text-[8px] font-extrabold uppercase text-zinc-700 tracking-[0.2em]">
              Anti <br /> Pelacakan
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center group cursor-help">
            <ShieldHalf
              size={16}
              className="text-[#3b82f6] opacity-30 group-hover:opacity-100 transition-opacity"
            />
            <p className="text-[8px] font-extrabold uppercase text-zinc-700 tracking-[0.2em]">
              Koneksi <br /> Privat
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center group cursor-help">
            <HeartHandshake
              size={16}
              className="text-[#3b82f6] opacity-30 group-hover:opacity-100 transition-opacity"
            />
            <p className="text-[8px] font-extrabold uppercase text-zinc-700 tracking-[0.2em]">
              Ekosistem <br /> Sehat
            </p>
          </div>
        </div>

        <div className="mt-10 flex justify-center items-center gap-2 text-[8px] font-heading font-extrabold uppercase text-zinc-800 tracking-[0.5em]">
          <span>Data Diolah Secara Lokal</span>
          <div className="w-1 h-1 bg-zinc-800 rounded-full"></div>
          <span>Bebas Kapitalisme Data</span>
        </div>
      </motion.div>
    </div>
  );
}
