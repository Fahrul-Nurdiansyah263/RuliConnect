"use client";

import React, { useState, useEffect } from "react";
import "./globals.css";
import { motion, AnimatePresence } from "framer-motion";
import { GiPyromaniac } from "react-icons/gi";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Zap,
  Shield,
  ArrowRight,
  Menu,
  X,
  Compass,
  Bell,
  Cloud,
  Smile,
  Send,
  MoreHorizontal,
  PenTool,
  Ghost,
  EyeOff,
  Flame,
  Globe,
  Plus,
  MousePointer2,
  Star,
  Anchor,
  Lock,
  Coffee,
  ShieldCheck,
  UserCheck,
  ZapOff,
  HeartHandshake,
} from "lucide-react";

const MotionGlobe = motion.create(Globe);

// Komponen Utama Aplikasi
export default function HomeClient() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const steps = [
    {
      id: "01",
      title: "Privasi Mutlak",
      desc: "Daftar tanpa perlu nomor telepon atau data sensitif yang bisa melacak identitas aslimu.",
    },
    {
      id: "02",
      title: "Kendali Konten",
      desc: "Atur siapa yang bisa melihat ceritamu. Tidak ada algoritma yang memaksa kontenmu ke orang asing.",
    },
    {
      id: "03",
      title: "Interaksi Sehat",
      desc: "Berbagi momen berharga tanpa tekanan jumlah likes publik atau komentar beracun.",
    },
  ];

  const faqs = [
    {
      q: "Seberapa aman data saya?",
      a: "Data Anda dienkripsi secara end-to-end. Kami tidak memiliki kunci untuk mengintip apa yang Anda bagikan.",
    },
    {
      q: "Apakah ada sistem pelacakan?",
      a: "Sama sekali tidak. Kami tidak memasang tracker iklan atau alat analisis yang memantau perilaku digital Anda.",
    },
    {
      q: "Bagaimana cara menjaga keamanan dari user toxic?",
      a: "Kami menggunakan moderasi berbasis komunitas yang ketat dan fitur blokir instan yang benar-benar memutus akses total.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <div className="min-h-screen scroll-smooth bg-[#0a0a0b] text-[#e4e4e7] overflow-x-hidden antialiased">
      {/* Noise Texture Layer */}
      <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.05]"></div>

      {/* Navigasi Modern Brutalist */}
      <nav
        className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? "py-4" : "py-8"}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 0, scale: 1.1 }}
              initial={{ rotate: -12 }}
              className="w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              <GiPyromaniac className="text-white w-5 h-5" />
            </motion.div>
            <span className="text-xl font-black tracking-tighter uppercase italic font-syne">
              ruli.conn
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="hidden md:flex items-center gap-10 bg-[#18181b]/90 backdrop-blur-md border border-white/5 px-10 py-3 rounded-full"
          >
            {["Visi", "Workflow", "Keamanan", "Manifesto", "FAQ"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-[10px] font-black uppercase tracking-widest hover:text-[#3b82f6] transition-colors font-syne"
                >
                  {item}
                </a>
              ),
            )}
          </motion.div>

          <Link href="/login">
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block bg-white text-black px-8 py-2.5 rounded-full text-xs font-black uppercase italic font-syne cursor-pointer"
            >
              Login
            </motion.button>
          </Link>

          <button
            className="md:hidden p-2 cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#121214] border-b border-white/5 px-6 py-10 space-y-8 overflow-hidden"
            >
              {["Visi", "Workflow", "Keamanan", "Manifesto", "FAQ"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-3xl font-black uppercase italic text-zinc-500 hover:text-white font-syne"
                  >
                    {item}
                  </a>
                ),
              )}
              <Link href="/login">
                <button className="w-full bg-[#3b82f6] py-5 cursor-pointer rounded-2xl font-black uppercase italic font-syne text-white">
                  Coba Sekarang
                </button>
              </Link>

            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="visi" className="relative pt-44 pb-20 px-6 overflow-hidden">
        <motion.div
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-40 -left-20 w-[40rem] h-[40rem] bg-[#3b82f6] blur-[150px] rounded-full z-0 pointer-events-none"
            ></motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-[14vw] md:text-[11rem] font-black leading-[0.75] uppercase tracking-tighter mb-12 relative z-10 text-left font-syne"
            >
              SAFE <br />
              <span className="text-outline opacity-20">DIGITAL</span> <br />
              <span className="flex items-center gap-4">SPACE</span>
            </motion.h1>

            <div className="grid md:grid-cols-2 gap-16 items-end relative z-10">
              <motion.div
                variants={itemVariants}
                className="max-w-md text-left"
              >
                <p className="text-2xl md:text-3xl font-medium leading-tight text-zinc-400">
                  RuliConnect adalah benteng privasimu di internet.{" "}
                  <span className="text-white italic underline decoration-[#3b82f6] decoration-4">
                    Ruang tanpa mata-mata
                  </span>
                  , tanpa pelacakan, dan tanpa toksisitas.
                </p>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex flex-col md:items-end gap-8"
              >
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#3b82f6] text-white px-12 py-6 rounded-full font-black text-2xl uppercase italic shadow-2xl shadow-blue-500/30 font-syne cursor-pointer"
                  >
                    Mulai Sekarang
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Scrolling Ticker */}
      <div className="py-12 border-y border-white/5 bg-[#121214] overflow-hidden relative rotate-1">
        <div className="animate-marquee-custom flex whitespace-nowrap overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <React.Fragment key={i}>
              <span className="text-5xl md:text-7xl font-black uppercase opacity-10 italic px-10 font-syne">
                #PrivacyIsAHumanRight
              </span>
              <span className="text-5xl md:text-7xl font-black uppercase italic text-[#3b82f6] px-10 font-syne">
                #NoTracking
              </span>
              <span className="text-5xl md:text-7xl font-black uppercase opacity-10 italic px-10 font-syne">
                #SafeSocial
              </span>
              <span className="text-5xl md:text-7xl font-black uppercase italic text-white px-10 font-syne">
                #MentalHealthFirst
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Workflow Section */}
      <section
        id="workflow"
        className="py-32 px-6 bg-white text-black rounded-[4rem] mx-2 md:mx-6 overflow-hidden mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-400 mb-6 font-syne">
              Keamanan Berlapis
            </h3>
            <h2 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter font-syne">
              LINDUNGI DIRIMU.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="relative z-10 space-y-8 text-left"
              >
                <div className="text-[12rem] font-black text-zinc-100 absolute -top-24 -left-10 z-0 select-none font-syne">
                  {step.id}
                </div>
                <div className="relative z-10 pt-10">
                  <h4 className="text-4xl font-black uppercase italic mb-6 font-syne">
                    {step.title}
                  </h4>
                  <p className="text-xl font-medium text-zinc-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Keamanan Bento Grid */}
      <section id="keamanan" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-8 bg-[#18181b] border border-white/5 p-12 md:p-20 rounded-[3.5rem] relative overflow-hidden group text-left"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#3b82f6] rounded-3xl flex items-center justify-center mb-10 group-hover:rotate-12 transition-transform">
                  <Lock className="text-white w-8 h-8" />
                </div>
                <h3 className="text-5xl md:text-7xl font-black uppercase italic leading-[0.9] mb-8 font-syne">
                  ENKRIPSI <br /> TOTAL.
                </h3>
                <p className="text-xl text-zinc-500 font-medium max-w-md leading-relaxed">
                  Setiap kata, gambar, dan momen yang Anda bagikan dienkripsi
                  secara militer. Hanya penerima yang Anda izinkan yang bisa
                  membukanya.
                </p>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-20 -right-20 text-[20rem] font-black opacity-[0.03] italic font-syne"
              >
                SECURE
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-4 bg-[#3b82f6] p-12 rounded-[3.5rem] text-white flex flex-col justify-between group shadow-xl shadow-blue-500/10 text-left"
            >
              <ShieldCheck
                size={64}
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div>
                <h3 className="text-4xl font-black uppercase italic mb-4 font-syne">
                  ZERO <br /> DATA ADS.
                </h3>
                <p className="text-blue-100 font-medium">
                  Kami tidak mengumpulkan data untuk iklan. Privasi Anda bukan
                  komoditas dagangan kami.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-4 bg-zinc-900 border border-white/10 p-12 rounded-[3.5rem] flex flex-col items-center text-center gap-6"
            >
              <UserCheck size={48} className="text-[#3b82f6]" />
              <h4 className="text-2xl font-black uppercase italic font-syne">
                VERIFIKASI MANUSIA.
              </h4>
              <p className="text-zinc-500 font-medium text-sm italic text-center">
                Sistem keamanan kami memastikan tidak ada bot yang bisa masuk
                dan merusak suasana.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 bg-[#1c1c20] p-12 rounded-[3.5rem] flex flex-col md:flex-row items-center gap-12 group"
            >
              <div className="flex-1 space-y-6 text-left">
                <h4 className="text-4xl font-black uppercase italic font-syne">
                  HAPUS JEJAK.
                </h4>
                <p className="text-zinc-500 font-medium">
                  Satu tombol untuk menghapus segalanya. Saat Anda pergi, tidak
                  ada satu bit data pun yang tertinggal di server kami.
                </p>
              </div>
              <div className="flex-1 w-full bg-black/40 rounded-3xl p-6 border border-white/5 space-y-4 text-left">
                <div className="flex justify-between items-center text-[10px] font-black text-zinc-600 uppercase">
                  <span>Data Cleanup</span>
                  <span className="text-[#ef4444]">Processing...</span>
                </div>
                <motion.div
                  initial={{ width: "100%" }}
                  whileInView={{ width: 0 }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2 bg-[#ef4444] rounded-full"
                ></motion.div>
                <div className="h-2 w-2/3 bg-zinc-800 rounded-full opacity-30"></div>
                <div className="h-2 w-1/2 bg-zinc-800 rounded-full opacity-30"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section id="manifesto" className="py-32 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            className="flex-1 relative order-2 md:order-1"
          >
            <div className="aspect-[4/5] bg-[#3b82f6] rounded-[4rem] -rotate-6 flex items-center justify-center p-10 shadow-2xl relative overflow-hidden">
              <MotionGlobe
                size={300}
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                strokeWidth={1}
                className="text-white opacity-10 absolute animate-spin-slow"
              />
              <HeartHandshake size={120} className="text-white relative z-10" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-10 order-1 md:order-2"
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-[0.9] tracking-tighter text-left font-syne">
              INTERNET <br /> HARUSNYA <br /> AMAN.
            </h2>
            <p className="text-xl text-zinc-400 font-medium leading-relaxed text-left">
              Kita terlalu sering dipaksa menukar privasi dengan koneksi.
              RuliConnect menolak kompromi itu. Kami membangun ruang di mana
              Anda bisa menjadi diri sendiri tanpa bayang-bayang eksploitasi
              data.
            </p>
            <ul className="space-y-4">
              {[
                "No Shadowbanning",
                "No Data Mining",
                "No Toxic Algorithms",
                "Pure Human Safety",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 font-black uppercase italic text-[#3b82f6] font-syne"
                >
                  <Star size={16} fill="currentColor" /> {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-7xl font-black uppercase italic text-center mb-24 tracking-tighter leading-none font-syne"
          >
            STANDAR <br /> KEAMANAN <br /> KAMI
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#18181b] p-10 rounded-[2.5rem] border border-white/5 group hover:border-[#3b82f6]/50 transition-all"
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-2xl font-black uppercase italic group-hover:text-[#3b82f6] transition-colors text-left font-syne">
                    {f.q}
                  </h4>
                  <Plus className="text-zinc-800 group-hover:rotate-45 transition-transform" />
                </div>
                <p className="mt-8 text-zinc-500 font-medium text-lg text-left leading-relaxed border-t border-white/5 pt-8">
                  {f.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6">
        <motion.div
          whileInView={{ scale: [0.95, 1] }}
          className="max-w-5xl mx-auto bg-[#3b82f6] rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/20"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 text-[25rem] font-black opacity-10 select-none italic font-syne"
          >
            S
          </motion.div>
          <div className="relative z-10 space-y-12">
            <h2 className="text-6xl md:text-9xl font-black  uppercase mb-12 italic tracking-tighter text-center font-syne">
              JADI <br /> AMAN.
            </h2>
            <p className="text-2xl text-blue-100 font-bold uppercase tracking-widest max-w-sm mx-auto font-syne">
              Ambil kembali hak privasimu hari ini. Gratis selamanya.
            </p>
            <Link href="/register">
              <motion.button
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#ffffff",
                  color: "#3b82f6",
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-white text-black px-16 py-8 rounded-full font-black text-3xl uppercase italic shadow-2xl font-syne cursor-pointer"
              >
                DAFTAR SEKARANG
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-black/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-24">
          <div className="col-span-2 space-y-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 group cursor-pointer">
              <motion.div
                animate={{ rotate: [0, -12, 12, 0] }}
                transition={{ repeat: Infinity, duration: 6 }}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <GiPyromaniac className="text-black w-5 h-5" />
              </motion.div>
              <span className="text-3xl font-black tracking-tighter uppercase italic text-white font-syne">
                ruli.conn
              </span>
            </div>
            <p className="text-zinc-500 max-w-md font-bold uppercase text-xs tracking-[0.3em] leading-loose mx-auto md:mx-0">
              RuliConnect adalah standar baru untuk media sosial yang aman.
              Dibangun dengan integritas untuk melindungi kebebasan berpendapat
              dan privasi individu.
            </p>
          </div>

          <div className="space-y-10 text-center md:text-left">
            <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.4em] font-syne">
              Navigasi
            </p>
            <ul className="space-y-4 text-sm font-bold uppercase italic font-syne">
              {["Visi", "Workflow", "Keamanan", "Manifesto", "FAQ"].map((l) => (
                <li key={l}>
                  <motion.a
                    whileHover={{ x: 10, color: "#3b82f6" }}
                    href={`#${l.toLowerCase()}`}
                    className="block"
                  >
                    {l}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10 text-center md:text-left">
            <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.4em] font-syne">
              Keamanan
            </p>
            <ul className="space-y-4 text-sm font-bold uppercase italic font-syne">
              {[
                "Audit Kode",
                "Kebijakan Privasi",
                "Transparansi Data",
                "Lapor Bug",
              ].map((l) => (
                <li key={l}>
                  <motion.a
                    whileHover={{ x: 10, color: "#3b82f6" }}
                    href="#"
                    className="block"
                  >
                    {l}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-40 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase text-zinc-300 tracking-[0.2em] text-center gap-6 font-syne">
          <p>© 2026 RULI LABS. PRIVACY PROTECTED. STAY SAFE.</p>
          <p>MADE FOR HUMANS IN INDONESIA.</p>
        </div>
      </footer>
    </div>
  );
}
