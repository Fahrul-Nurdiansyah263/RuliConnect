'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/lib/supabase';

export function useChat(currentUserId, otherUserId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const isMountedRef = useRef(true);

  const markAsRead = useCallback(async () => {
    if (!currentUserId || !otherUserId) return;

    await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('sender_id', otherUserId)
      .eq('receiver_id', currentUserId)
      .eq('is_read', false);

    setMessages((prev) =>
      prev.map((m) =>
        m.sender_id === otherUserId ? { ...m, is_read: true } : m
      )
    );
  }, [currentUserId, otherUserId]);

  useEffect(() => {
    if (!currentUserId || !otherUserId) return;

    isMountedRef.current = true;
    setLoading(true);
    setMessages([]);

    supabase
      .from('messages')
      .select('*')
      .or(
        `and(sender_id.eq.${currentUserId},receiver_id.eq.${otherUserId}),` +
        `and(sender_id.eq.${otherUserId},receiver_id.eq.${currentUserId})`
      )
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!isMountedRef.current) return;
        if (!error && data) setMessages(data);
        setLoading(false);
        markAsRead();
      });

    const channelName = `chat:${[currentUserId, otherUserId].sort().join(':')}`;

    const channel = supabase
      .channel(channelName)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `receiver_id=eq.${currentUserId}`,
      }, (payload) => {
        if (!isMountedRef.current) return;
        const newMsg = payload.new;
        if (newMsg.sender_id !== otherUserId) return;

        setMessages((prev) => {
          if (prev.some((m) => m.id === newMsg.id)) return prev;
          return [...prev, newMsg];
        });

        markAsRead();
      })
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'messages',
        filter: `sender_id=eq.${currentUserId}`,
      }, (payload) => {
        if (!isMountedRef.current) return;
        setMessages((prev) =>
          prev.map((m) => (m.id === payload.new.id ? payload.new : m))
        );
      })
      .subscribe();

    return () => {
      isMountedRef.current = false;
      supabase.removeChannel(channel);
    };
  }, [currentUserId, otherUserId, markAsRead]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || !currentUserId || !otherUserId) return false;

      const optimisticId = `opt-${Date.now()}`;
      const optimisticMsg = {
        id: optimisticId,
        sender_id: currentUserId,
        receiver_id: otherUserId,
        messages: text.trim(),
        created_at: new Date().toISOString(),
        is_read: false,
      };

      setMessages((prev) => [...prev, optimisticMsg]);
      setSending(true);

      const { data, error } = await supabase
        .from('messages')
        .insert({
          sender_id: currentUserId,
          receiver_id: otherUserId,
          messages: text.trim(),
        })
        .select()
        .single();

      setSending(false);

      if (error) {
        setMessages((prev) => prev.filter((m) => m.id !== optimisticId));
        return false;
      }

      if (data) {
        setMessages((prev) =>
          prev.map((m) => (m.id === optimisticId ? data : m))
        );
      }

      return true;
    },
    [currentUserId, otherUserId]
  );

  return { messages, loading, sending, sendMessage, markAsRead };
}