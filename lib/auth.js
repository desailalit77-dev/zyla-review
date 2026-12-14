import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase/server';

export const ROLE_PERMS = { admin: ['all'], sales: ['create', 'edit'], support: ['edit'], delivery: ['delivery'], accounts: ['payment'] };
export const can = (me, p) => ROLE_PERMS[me.role].includes('all') || ROLE_PERMS[me.role].includes(p);

export async function getMe() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const { data: me, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (!me || !me.active) {
    const why = error ? 'query error: ' + error.message : !me ? 'no profile row for this login id' : 'profile is turned off';
    redirect('/noaccess?id=' + user.id + '&why=' + encodeURIComponent(why));
  }
  return { sb, me };
}
