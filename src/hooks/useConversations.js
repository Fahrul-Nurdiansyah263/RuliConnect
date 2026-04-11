'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/lib/supabase';

export function useConversations(currentUserId) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const isMounted = useRef(true);

  const fetchConversations = useCallback(async () => {
    if (!currentUserId) return;

    const { data: msgs, error } = await supabase
      .from('messages')
      .select('*')
      .or(`sender_id.eq.${currentUserId},receiver_id.eq.${currentUserId}`)
      .order('created_at', { ascending: false });

    if (!isMounted.current) return;
    if (error || !msgs) {
      setLoading(false);
      return;
    }

    const partnerMap = new Map();
    for (const msg of msgs) {
      const partnerId =
        msg.sender_id === currentUserId ? msg.receiver_id : msg.sender_id;
      if (!partnerMap.has(partnerId)) {
        partnerMap.set(partnerId, msg);
      }
    }

    const partnerIds = [...partnerMap.keys()];
    if (partnerIds.length === 0) {
      setConversations([]);
      setLoading(false);
      return;
    }

    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, username, full_name, avatar_url')
      .in('id', partnerIds);

    if (!isMounted.current) return;

    const profileMap = new Map(profiles?.map((p) => [p.id, p]) || []);

    const result = partnerIds
      .map((pid) => ({
        partner: profileMap.get(pid),
        lastMsg: partnerMap.get(pid),
      }))
      .filter((c) => c.partner)
      .sort((a, b) => new Date(b.lastMsg.created_at) - new Date(a.lastMsg.created_at));

    setConversations(result);
    setLoading(false);
  }, [currentUserId]);

  useEffect(() => {
    if (!currentUserId) return;

    isMounted.current = true;

    (async () => {
      setLoading(true);
      await fetchConversations();
    })();

    return () => {
      isMounted.current = false;
    };
  }, [currentUserId, fetchConversations]);

  useEffect(() => {
    if (!currentUserId) return;

    const channel = supabase
      .channel(`conversations-list-${currentUserId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const msg = payload.new;
          const isRelevant =
            msg.sender_id === currentUserId || msg.receiver_id === currentUserId;
          if (isRelevant) {
            fetchConversations();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, fetchConversations]);

  return { conversations, loading, refetch: fetchConversations };
}