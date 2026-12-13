import { supabaseServer } from './supabase/server';

export async function requireUser() {
  const { data: { user } } = await supabaseServer().auth.getUser();
  return user;
}
