'use server';
import { revalidatePath } from 'next/cache';
import { getMe, can } from '../lib/auth';
import { supabaseAdmin } from '../lib/supabase/admin';

export async function setStage(id, stage) {
  const { sb, me } = await getMe();
  if (!(can(me, 'delivery') || can(me, 'all'))) return { error: 'Not allowed' };
  const n = Number(stage); if (![0, 1, 2].includes(n)) return { error: 'Bad stage' };
  const { data: b } = await sb.from('businesses').select('id').eq('id', id).maybeSingle(); // visibility via RLS
  if (!b) return { error: 'Business not found' };
  const { error } = await supabaseAdmin().from('businesses').update({ delivery_stage: n }).eq('id', id);
  revalidatePath('/');
  return error ? { error: error.message } : { ok: true };
}

export async function assignOwner(id, ownerId) {
  const { me } = await getMe();
  if (!can(me, 'all')) return { error: 'Only the Super Admin can reassign' };
  const admin = supabaseAdmin();
  const { data: u } = await admin.from('profiles').select('id,active').eq('id', ownerId).maybeSingle();
  if (!u || !u.active) return { error: 'Choose an active employee' };
  const { error } = await admin.from('businesses').update({ owner: ownerId }).eq('id', id);
  revalidatePath('/');
  return error ? { error: error.message } : { ok: true };
}

export async function saveWa(d) {
  const { me } = await getMe();
  if (!(me.role === 'admin' || me.wa_enabled)) return { error: 'WhatsApp is not enabled for your account' };
  const num = String(d.num || '').replace(/\D/g, '').slice(0, 15);
  const { error } = await supabaseAdmin().from('profiles').update({ wa_number: num || null, wa_demo: String(d.demo ?? '').slice(0, 2000), wa_up: String(d.up ?? '').slice(0, 2000) }).eq('id', me.id);
  revalidatePath('/whatsapp');
  return error ? { error: error.message } : { ok: true };
}

export async function toggleWhatsApp(id) {
  const { me } = await getMe();
  if (!can(me, 'all')) return { error: 'Not allowed' };
  const admin = supabaseAdmin();
  const { data: u } = await admin.from('profiles').select('wa_enabled').eq('id', id).single();
  await admin.from('profiles').update({ wa_enabled: !u.wa_enabled }).eq('id', id);
  revalidatePath('/employees');
  return { ok: true };
}

export async function updateName(name) {
  const { me } = await getMe();
  const n = String(name || '').trim().slice(0, 80);
  if (!n) return { error: 'Enter your full name' };
  const { error } = await supabaseAdmin().from('profiles').update({ name: n }).eq('id', me.id);
  revalidatePath('/', 'layout');
  return error ? { error: error.message } : { ok: true };
}
