'use client';

import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export default function VaultTab() {
  return (
    <motion.div
      key="vault"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-20 text-center space-y-4"
    >
      <Lock size={64} className="mx-auto text-[#3b82f6] opacity-20" />
      <h2 className="text-2xl font-heading font-extrabold uppercase italic">Brankas Terkunci</h2>
      <p className="text-zinc-500 text-sm max-w-sm mx-auto tracking-wide">
        Data sensitif Anda sedang dienkripsi. Masukkan kunci utama untuk mengakses brankas.
      </p>
    </motion.div>
  );
}