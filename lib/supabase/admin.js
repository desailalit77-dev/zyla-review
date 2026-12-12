import { createClient } from '@supabase/supabase-js';

// Server only: bypasses RLS. Use only inside server actions / route handlers after checking the caller is an admin.
export function supabaseAdmin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
