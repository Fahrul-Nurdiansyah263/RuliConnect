'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Search, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useChat } from '@/hooks/useChat';
import Image from 'next/image';
import { BsCheck, BsCheckAll } from 'react-icons/bs';
import { useConversations } from '@/hooks/useConversations';

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(ts) {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) return 'Hari ini';
  if (d.toDateString() === yesterday.toDateString()) return 'Kemarin';
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatLastTime(ts) {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) {
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }
  if (d.toDateString() === yesterday.toDateString()) return 'Kemarin';
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

function MessageBubble({ msg, isMine }) {
  const renderTicks = () => {
    if (!isMine) return null;

    if (msg.id?.startsWith('opt-')) {
      return <BsCheck className="inline ml-1 text-blue-200/50" size={16} />;
    }

    if (msg.is_read) {
      return <BsCheckAll className="inline ml-1 text-blue-300" size={16} />;
    }

    return <BsCheck className="inline ml-1 text-blue-200/50" size={16} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.18 }}
      className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[72%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isMine
            ? 'bg-[#3b82f6] text-white rounded-br-sm shadow-lg shadow-blue-500/20'
            : 'bg-[#1c1c1f] text-zinc-200 border border-white/5 rounded-bl-sm'
          }`}
      >
        <p className="break-words">{msg.messages}</p>
        <p className={`text-[10px] mt-1 flex items-center gap-0.5 ${isMine ? 'justify-end text-blue-200/70' : 'text-zinc-600'}`}>
          {formatTime(msg.created_at)}
          {renderTicks()}
        </p>
      </div>
    </motion.div>
  );
}

function DateSeparator({ label }) {
  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-white/5" />
      <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{label}</span>
      <div className="flex-1 h-px bg-white/5" />
    </div>
  );
}

function ChatWindow({ currentUserId, otherUser, onBack }) {
  const { messages, loading, sending, sendMessage } = useChat(currentUserId, otherUser?.id);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input;
    setInput('');
    await sendMessage(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const grouped = [];
  let lastDate = null;
  for (const msg of messages) {
    const d = formatDate(msg.created_at);
    if (d !== lastDate) {
      grouped.push({ type: 'date', label: d });
      lastDate = d;
    }
    grouped.push({ type: 'msg', data: msg });
  }

  const initials = otherUser?.username?.slice(0, 2).toUpperCase() || 'AN';

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-[#0f0f11] shrink-0">
        <button
          onClick={onBack}
          className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer mr-1"
        >
          <ArrowLeft size={16} className="text-zinc-400" />
        </button>

        {otherUser?.avatar_url ? (
          <Image
            src={otherUser.avatar_url}
            alt={otherUser.username}
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover border border-white/10"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-xs font-bold text-[#3b82f6]">
            {initials}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-zinc-200 truncate">
            {otherUser?.full_name || otherUser?.username}
          </p>
          <p className="text-[10px] text-zinc-600 truncate">@{otherUser?.username}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest hidden sm:block">
            Aktif
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 space-y-1.5">
        {loading ? (
          <div className="flex items-center justify-center h-full opacity-30">
            <Loader2 size={24} className="animate-spin text-zinc-600" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 opacity-25">
            <MessageCircle size={40} className="text-zinc-700" />
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
              Mulai percakapan
            </p>
          </div>
        ) : (
          grouped.map((item, i) =>
            item.type === 'date' ? (
              <DateSeparator key={`date-${i}`} label={item.label} />
            ) : (
              <MessageBubble
                key={item.data.id}
                msg={item.data}
                isMine={item.data.sender_id === currentUserId}
              />
            )
          )
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-4 py-3 border-t border-white/5 bg-[#0f0f11] shrink-0">
        <div className="flex items-end gap-3 bg-[#18181b] border border-white/5 rounded-2xl px-4 py-2 focus-within:border-[#3b82f6]/40 transition-all">
          <textarea
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tulis pesan... (Enter untuk kirim)"
            rows={1}
            className="flex-1 bg-transparent resize-none text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none py-1 max-h-32 scrollbar-hide"
            style={{ lineHeight: '1.5rem' }}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            disabled={!input.trim() || sending}
            id="send-message-btn"
            className="p-2 rounded-xl bg-[#3b82f6] text-white hover:bg-blue-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 shadow-lg shadow-blue-500/20"
          >
            {sending ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </motion.button>
        </div>
        <p className="text-[10px] text-zinc-700 mt-1.5 text-center">
          Shift+Enter untuk baris baru
        </p>
      </div>
    </div>
  );
}

function ConversationList({ currentUserId, selectedId, onSelect }) {
  const { conversations, loading } = useConversations(currentUserId);
  const [search, setSearch] = useState('');
  const [allUsers, setAllUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      const { data } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .neq('id', currentUserId)
        .order('username');
      if (data) setAllUsers(data);
      setLoadingUsers(false);
    };
    fetchUsers();
  }, [currentUserId]);

  const isSearching = search.trim().length > 0;

  const filteredConversations = conversations.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.partner?.username?.toLowerCase().includes(q) ||
      c.partner?.full_name?.toLowerCase().includes(q)
    );
  });

  const filteredUsers = allUsers.filter((u) => {
    const q = search.toLowerCase();
    return (
      u.username?.toLowerCase().includes(q) ||
      u.full_name?.toLowerCase().includes(q)
    );
  });

  const renderAvatar = (person, isSelected) => {
    const initials = person?.username?.slice(0, 2).toUpperCase() || 'AN';
    if (person?.avatar_url) {
      return (
        <Image
          src={person.avatar_url}
          alt={person.username}
          width={40}
          height={40}
          className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0"
        />
      );
    }
    return (
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isSelected
            ? 'bg-[#3b82f6]/20 text-[#3b82f6] border border-[#3b82f6]/30'
            : 'bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/10'
          }`}
      >
        {initials}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-white/5 shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 w-3.5 h-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari atau mulai chat baru..."
            className="w-full bg-[#18181b] border border-white/5 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[#3b82f6]/40 transition-all placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide py-2">
        {isSearching ? (
          loadingUsers ? (
            <div className="flex justify-center py-8 opacity-30">
              <Loader2 size={20} className="animate-spin text-zinc-600" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-12 text-center opacity-30 space-y-2">
              <MessageCircle size={28} className="mx-auto text-zinc-700" />
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                User tidak ditemukan
              </p>
            </div>
          ) : (
            <>
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold px-4 pb-2">
                Semua User
              </p>
              {filteredUsers.map((user) => {
                const isSelected = selectedId === user.id;
                return (
                  <motion.button
                    key={user.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { onSelect(user); setSearch(''); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-all cursor-pointer rounded-xl ${isSelected ? 'bg-[#3b82f6]/10 border-r-2 border-[#3b82f6]' : 'hover:bg-white/5'
                      }`}
                  >
                    {renderAvatar(user, isSelected)}
                    <div className="flex-1 min-w-0 text-left">
                      <p className={`text-sm font-bold truncate ${isSelected ? 'text-zinc-100' : 'text-zinc-300'}`}>
                        {user.full_name || user.username}
                      </p>
                      <p className="text-[11px] text-zinc-600 truncate">@{user.username}</p>
                    </div>
                  </motion.button>
                );
              })}
            </>
          )

        ) : (
          loading ? (
            <div className="space-y-1 px-2 pt-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-3 rounded-xl animate-pulse">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-zinc-800 rounded w-28" />
                    <div className="h-2 bg-zinc-800 rounded w-40" />
                  </div>
                  <div className="h-2 bg-zinc-800 rounded w-8" />
                </div>
              ))}
            </div>
          ) : conversations.length === 0 ? (
            <div className="py-12 text-center opacity-30 space-y-2 px-4">
              <MessageCircle size={28} className="mx-auto text-zinc-700" />
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                Belum ada percakapan
              </p>
              <p className="text-[10px] text-zinc-700">
                Cari user di atas untuk mulai chat
              </p>
            </div>
          ) : (
            filteredConversations.map(({ partner, lastMsg }) => {
              const isSelected = selectedId === partner.id;
              const preview = lastMsg.messages;

              return (
                <motion.button
                  key={partner.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelect(partner)}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-all cursor-pointer ${isSelected ? 'bg-[#3b82f6]/10 border-r-2 border-[#3b82f6]' : 'hover:bg-white/5'
                    }`}
                >
                  {renderAvatar(partner, isSelected)}
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm font-bold truncate ${isSelected ? 'text-zinc-100' : 'text-zinc-300'}`}>
                        {partner.full_name || partner.username}
                      </p>
                      <span className="text-[10px] text-zinc-600 shrink-0">
                        {formatLastTime(lastMsg.created_at)}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-600 truncate mt-0.5">
                      {preview}
                    </p>
                  </div>
                </motion.button>
              );
            })
          )
        )}
      </div>
    </div>
  );
}

export default function ChatTab({ currentUser }) {
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  const handleBack = () => {
    setSelectedUser(null);
  };

  return (
    <motion.div
      key="chat"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-[calc(100vh-8rem)] -mx-4 lg:-mx-8 -mt-4 lg:-mt-8"
    >
      <div className="flex h-full bg-[#0a0a0b] border border-white/5 rounded-2xl overflow-hidden">
        <div
          className={`w-full lg:w-80 lg:flex flex-col border-r border-white/5 bg-[#0f0f11] shrink-0 ${selectedUser ? 'hidden lg:flex' : 'flex'
            }`}
        >
          <div className="px-4 py-4 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-2">
              <MessageCircle size={16} className="text-[#3b82f6]" />
              <h2 className="font-heading font-extrabold uppercase italic text-sm tracking-tight">
                Pesan
              </h2>
            </div>
            <p className="text-[10px] text-zinc-600 mt-0.5 ml-6">
              Direct Message • Realtime
            </p>
          </div>

          <ConversationList
            currentUserId={currentUser?.id}
            selectedId={selectedUser?.id}
            onSelect={handleSelectUser}
          />
        </div>

        <div
          className={`flex-1 flex flex-col ${selectedUser ? 'flex' : 'hidden lg:flex'
            }`}
        >
          <AnimatePresence mode="wait">
            {selectedUser ? (
              <motion.div
                key={selectedUser.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <ChatWindow
                  currentUserId={currentUser?.id}
                  otherUser={selectedUser}
                  onBack={handleBack}
                />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center gap-4 opacity-20"
              >
                <div className="w-16 h-16 bg-[#18181b] rounded-2xl flex items-center justify-center border border-white/5">
                  <MessageCircle size={28} className="text-zinc-600" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
                    Pilih Percakapan
                  </p>
                  <p className="text-xs text-zinc-700 mt-1">
                    Klik user di sebelah kiri untuk mulai chat
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
