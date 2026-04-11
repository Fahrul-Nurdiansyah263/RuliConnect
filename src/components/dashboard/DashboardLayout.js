'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Globe, Lock, User, LogOut, X, Menu, Bell, Search, Users, MessageCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import FeedTab from './tabs/FeedTab';
import ProfileTab from './tabs/ProfileTab';
import VaultTab from './tabs/VaultTab';
import PeopleTab from './tabs/PeopleTab';
import ChatTab from './tabs/ChatTab';
import NextImage from 'next/image';
import { useConversations } from '@/hooks/useConversations';

const navItems = [
  { id: 'feed', icon: <Globe size={20} />, label: 'Feed Aman' },
  { id: 'people', icon: <Users size={20} />, label: 'Koneksi' },
  { id: 'chat', icon: <MessageCircle size={20} />, label: 'Pesan' },
  { id: 'vault', icon: <Lock size={20} />, label: 'Brankas Data' },
  { id: 'profile', icon: <User size={20} />, label: 'Profil Saya' },
];

export default function DashboardLayout() {
  const { user, profile, loading, handleLogout } = useAuth();
  const [activeTab, setActiveTab] = useState('feed');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  const initials = profile?.username
    ? profile.username.slice(0, 2).toUpperCase()
    : 'RU';

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 bg-[#3b82f6] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 animate-pulse">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <p className="text-zinc-600 text-xs uppercase tracking-widest font-bold">
            Verifying Session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e4e4e7] flex overflow-hidden font-sans antialiased relative">
      <div className="noise-overlay" />

      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed lg:relative inset-y-0 left-0 z-[110]
        flex flex-col w-72 bg-[#0f0f11] border-r border-white/5 p-6
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 cursor-pointer bg-white/5 rounded-xl hover:bg-white/10 transition-all"
        >
          <X size={18} className="text-zinc-400" />
        </button>

        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-[#3b82f6] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-heading font-extrabold uppercase italic tracking-tighter">ruli.conn</span>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer ${activeTab === item.id
                  ? 'bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20'
                  : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                }`}
            >
              {item.icon}
              <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.02, x: 3 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogout}
          className="flex items-center cursor-pointer gap-3 px-4 py-3 rounded-2xl bg-[#18181b] border border-white/10 text-zinc-500 hover:text-red-500 hover:border-red-500/30 transition-all font-bold text-[10px] uppercase tracking-[0.2em] w-full mt-4"
        >
          <div className="p-2 bg-red-500/10 rounded-lg">
            <LogOut size={16} className="text-red-500" />
          </div>
          Logout Session
        </motion.button>
      </aside>

      <div className="flex-1 h-screen overflow-y-auto scrollbar-hide flex flex-col relative">
        <header className="sticky top-0 z-[99] bg-[#0a0a0b]/80 backdrop-blur-md border-b border-white/5 px-4 lg:px-8 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2.5 bg-white/5 cursor-pointer rounded-xl border border-white/5 hover:bg-white/10 transition-all"
          >
            <Menu size={20} className="text-zinc-400" />
          </button>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4" />
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Search digital footprints..."
              className="w-full bg-white/5 border border-white/5 rounded-full pl-12 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#3b82f6]/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto flex-shrink-0">
            <button className="p-2.5 bg-white/5 rounded-full hover:bg-white/10 transition-all relative">
              <Bell size={20} className="text-zinc-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#3b82f6] rounded-full border-2 border-[#0a0a0b]" />
            </button>
            <div
              onClick={() => handleTabChange('profile')}
              className={`h-10 w-10 rounded-full border-2 cursor-pointer transition-all flex items-center justify-center font-heading font-bold text-xs ${activeTab === 'profile'
                  ? 'border-[#3b82f6] bg-[#3b82f6]/10 text-[#3b82f6]'
                  : 'border-white/10 bg-[#18181b]'
                }`}
            >
              {user.profiles?.avatar_url ? (
                <NextImage
                  src={user.profiles.avatar_url}
                  alt={user.profiles?.username || 'avatar'}
                  width={36}
                  height={36}
                  unoptimized
                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[10px] font-heading font-bold text-[#3b82f6]">
                  {user.profiles?.username?.slice(0, 2).toUpperCase() || 'AN'}
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="max-w-5xl w-full mx-auto p-4 lg:p-8">
          <AnimatePresence mode="wait" >
            {activeTab === 'feed' && <FeedTab currentUser={user} />}
            {activeTab === 'people' && <PeopleTab currentUser={user} />}
            {activeTab === 'chat' && <ChatTab currentUser={user} />}
            {activeTab === 'profile' && <ProfileTab user={user} profile={profile} initials={initials} />}
            {activeTab === 'vault' && <VaultTab />}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}