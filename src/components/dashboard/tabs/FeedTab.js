'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import ComposeBox from '../feed/ComposeBox';
import PostCard from '../feed/PostCard';

const POST_SELECT = `
  id,
  content,
  image_url,
  created_at,
  profiles (id, username, full_name, avatar_url),
  likes (id, user_id),
  comments (id)
`;

const COMMENT_SELECT = `
  id,
  content,
  created_at,
  profiles (id, username, full_name, avatar_url)
`;

export default function FeedTab({ currentUser }) {
  const [posts, setPosts] = useState([]);
  const [postContent, setPostContent] = useState('');
  const [posting, setPosting] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [openCommentPostId, setOpenCommentPostId] = useState(null);
  const [commentsMap, setCommentsMap] = useState({});
  const [loadingComments, setLoadingComments] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [currentProfile, setCurrentProfile] = useState(null);

  useEffect(() => {
    if (!currentUser?.id) return;
    supabase
      .from('profiles')
      .select('id, username, full_name, avatar_url')
      .eq('id', currentUser.id)
      .single()
      .then(({ data }) => {
        if (data) setCurrentProfile(data);
      });
  }, [currentUser?.id]);

  useEffect(() => {
    let ignore = false;

    const loadPosts = async () => {
      setLoadingPosts(true);
      const { data } = await supabase
        .from('posts')
        .select(POST_SELECT)
        .order('created_at', { ascending: false });

      if (!ignore && data) {
        setPosts(data);
        setLoadingPosts(false);
      }
    };

    loadPosts();
    return () => { ignore = true; };
  }, []);

  useEffect(() => {
    const channel = supabase
      .channel('posts-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'posts' },
        async (payload) => {
          const { data } = await supabase
            .from('posts')
            .select(POST_SELECT)
            .eq('id', payload.new.id)
            .single();

          if (data) {
            setPosts((prev) => {
              if (prev.some((p) => p.id === data.id)) return prev;
              return [data, ...prev];
            });
          }
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const uploadPostImage = async (file) => {
    if (!file) return null;

    const fileExt = file.name.split('.').pop();
    const filePath = `${currentUser.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('posts') 
      .upload(filePath, file, { upsert: false });

    if (uploadError) {
      console.error('Upload Error:', uploadError.message);
      return null;
    }

    const { data } = supabase.storage
      .from('posts')
      .getPublicUrl(filePath);

    return data.publicUrl; 
  };

  const handlePost = async (imageFile = null) => {
    if (!postContent.trim()) return;
    setPosting(true);

    const tempId = `temp-${Date.now()}`;
    let imageUrl = null;
    
    if (imageFile) {
      imageUrl = await uploadPostImage(imageFile);
    }

    const optimisticPost = {
      id: tempId,
      content: postContent,
      image_url: imageUrl, 
      created_at: new Date().toISOString(),
      profiles: {
        id: currentUser.id,
        username: currentProfile?.username || currentUser.email?.split('@')[0],
        full_name: currentProfile?.full_name || null,
        avatar_url: currentProfile?.avatar_url || null,
      },
      likes: [],
      comments: [],
      _optimistic: true,
    };

    setPosts((prev) => [optimisticPost, ...prev]);
    setPostContent('');
    setPosting(false);

    const { data, error } = await supabase
      .from('posts')
      .insert({
        content: optimisticPost.content,
        user_id: currentUser.id,
        image_url: imageUrl, 
      })
      .select('id')
      .single();

    if (error) {
      setPosts((prev) => prev.filter((p) => p.id !== tempId));
    } else if (data) {
      setPosts((prev) =>
        prev.map((p) => (p.id === tempId ? { ...p, id: data.id, _optimistic: false } : p))
      );
    }
  };

  const handleDeletePost = async (post) => {
    setPosts((prev) => prev.filter((p) => p.id !== post.id));

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', post.id)
      .eq('user_id', currentUser.id);

    if (error) {
      setPosts((prev) => [post, ...prev]);
    }
  };

  const handleLike = async (post) => {
    if (!currentUser?.id) return;
    if (post._optimistic || String(post.id).startsWith('temp-')) return;

    const alreadyLiked = post.likes?.some((l) => l.user_id === currentUser.id);

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== post.id) return p;
        const newLikes = alreadyLiked
          ? (p.likes || []).filter((l) => l.user_id !== currentUser.id)
          : [...(p.likes || []), { id: Date.now(), user_id: currentUser.id }];
        return { ...p, likes: newLikes };
      })
    );

    if (alreadyLiked) {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('post_id', post.id)
        .eq('user_id', currentUser.id);

      if (error) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id !== post.id
              ? p
              : { ...p, likes: [...(p.likes || []), { id: Date.now(), user_id: currentUser.id }] }
          )
        );
      }
    } else {
      const { error } = await supabase
        .from('likes')
        .insert({ post_id: post.id, user_id: currentUser.id });

      if (error) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id !== post.id
              ? p
              : { ...p, likes: (p.likes || []).filter((l) => l.user_id !== currentUser.id) }
          )
        );
      }
    }
  };

  const fetchComments = async (postId) => {
    setLoadingComments(true);
    const { data, error } = await supabase
      .from('comments')
      .select(COMMENT_SELECT)
      .eq('post_id', postId)
      .order('created_at', { ascending: true });

    if (!error && data) {
      setCommentsMap((prev) => ({ ...prev, [postId]: data }));
    }
    setLoadingComments(false);
  };

  const toggleComments = (postId) => {
    if (openCommentPostId === postId) {
      setOpenCommentPostId(null);
      setNewCommentText('');
    } else {
      setOpenCommentPostId(postId);
      setNewCommentText('');
      if (!commentsMap[postId]) fetchComments(postId);
    }
  };

  const handleSubmitComment = async (postId) => {
    if (!newCommentText.trim() || !currentUser?.id) return;
    setSubmittingComment(true);

    const tempId = `temp-comment-${Date.now()}`;
    const optimisticComment = {
      id: tempId,
      content: newCommentText.trim(),
      created_at: new Date().toISOString(),
      profiles: {
        id: currentUser.id,
        username: currentProfile?.username || currentUser.email?.split('@')[0],
        full_name: currentProfile?.full_name || null,
        avatar_url: currentProfile?.avatar_url || null, 
      },
      _optimistic: true,
    };

    setCommentsMap((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), optimisticComment],
    }));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, comments: [...(p.comments || []), { id: tempId }] } : p
      )
    );
    setNewCommentText('');
    setSubmittingComment(false);

    const { data, error } = await supabase
      .from('comments')
      .insert({ post_id: postId, user_id: currentUser.id, content: optimisticComment.content })
      .select(COMMENT_SELECT)
      .single();

    if (error) {
      setCommentsMap((prev) => ({
        ...prev,
        [postId]: (prev[postId] || []).filter((c) => c.id !== tempId),
      }));
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: (p.comments || []).filter((c) => c.id !== tempId) }
            : p
        )
      );
    } else if (data) {
      setCommentsMap((prev) => ({
        ...prev,
        [postId]: (prev[postId] || []).map((c) =>
          c.id === tempId ? { ...data, _optimistic: false } : c
        ),
      }));
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: (p.comments || []).map((c) => (c.id === tempId ? { id: data.id } : c)) }
            : p
        )
      );
    }
  };

  const handleDeleteComment = async (commentId, postId) => {
    setCommentsMap((prev) => ({
      ...prev,
      [postId]: (prev[postId] || []).filter((c) => c.id !== commentId),
    }));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, comments: (p.comments || []).filter((c) => c.id !== commentId) }
          : p
      )
    );

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId)
      .eq('user_id', currentUser.id);

    if (error) {
      fetchComments(postId);
    }
  };

  return (
    <motion.div
      key="feed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <ComposeBox
        value={postContent}
        onChange={setPostContent}
        posting={posting}
        onSubmit={handlePost} 
      />

      {loadingPosts ? (
        <div className="py-20 text-center opacity-30">
          <div className="w-8 h-8 border-2 border-zinc-700 border-t-[#3b82f6] rounded-full animate-spin mx-auto" />
        </div>
      ) : posts.length === 0 ? (
        <div className="py-20 text-center space-y-4 opacity-30">
          <ShieldCheck size={48} className="mx-auto text-zinc-700" />
          <p className="font-heading font-extrabold uppercase italic text-sm tracking-widest">
            Protected Digital Space
          </p>
          <p className="text-xs max-w-xs mx-auto">
            Share your safe stories to fill this private feed.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onLike={handleLike}
              onDelete={handleDeletePost}
              isCommentOpen={openCommentPostId === post.id}
              onToggleComments={toggleComments}
              comments={commentsMap[post.id] || []}
              loadingComments={loadingComments}
              commentInput={newCommentText}
              submittingComment={submittingComment}
              onCommentChange={setNewCommentText}
              onSubmitComment={handleSubmitComment}
              onDeleteComment={handleDeleteComment}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}