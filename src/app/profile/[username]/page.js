export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import ProfileView from '@/components/ProfileView';
import { supabase } from '@/lib/supabase';

export default async function ProfilePage({ params }) {
  const { username } = await params;

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single();

  if (error || !profile) return notFound();

  const { data: posts } = await supabase
    .from('posts')
    .select(`
      *,
      profiles (id, username, full_name, avatar_url),
      likes (user_id),
      comments (id)
    `)
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false });


  return (
    <ProfileView
      profile={profile}
      posts={posts || []}
    />
  );
}