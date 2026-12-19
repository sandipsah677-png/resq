import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://fkswjkbsmypfjeqncutf.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_zukA4tDQk21y-O6IVM8XFA_sXMdTyfx';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Ensures an authenticated Supabase session exists (anonymous sign-in on first load)
 * so strict RLS (auth.uid() = user_id) protects every user's rows.
 */
export async function ensureSupabaseSession() {
  const { data: sessionData } = await supabase.auth.getSession();
  if (sessionData?.session?.user) {
    return sessionData.session.user;
  }
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) {
    throw error;
  }
  return data?.user || null;
}
