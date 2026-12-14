'use server';
import { getMe, can } from '../lib/auth';
import { supabaseAdmin } from '../lib/supabase/admin';

const RESERVED = new Set(['login','logout','employees','businesses','api','auth','r','c','catalog','noaccess','payments','whatsapp','expired','terms','privacy','refund','admin','dashboard','_next','favicon.ico']);
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'business';

export async function saveBusiness(d) {
  const { sb, me } = await getMe();
  if (!can(me, 'create')) return { error: 'You do not have permission to add businesses' };
  const name = String(d.name || '').trim().slice(0, 120);
  const mobile = String(d.mobile || '').replace(/\D/g, '').slice(-10);
  const types = (Array.isArray(d.types) ? d.types : []).map((t) => String(t).trim().slice(0, 40)).filter(Boolean).slice(0, 3);
  const mode = ['review', 'card', 'catalog'].includes(d.mode) ? d.mode : 'review';
  const pidRaw = d.pid ? String(d.pid).trim() : '';
  if (pidRaw && !/^[A-Za-z0-9_-]{20,200}$/.test(pidRaw)) return { error: 'Invalid Google Place ID' };
  const pid = pidRaw || null;
  const address = d.address ? String(d.address).slice(0, 300) : null;
  if (!name) return { error: 'Enter the business name' };
  if (!types.length) return { error: 'Add at least one business type' };
  if (mobile.length < 10) return { error: 'Enter a 10-digit mobile number' };
  const row = { name, mobile, category: types.join(', '), place_id: pid, address, mode };
  if (d.id) {
    const { data: vis } = await sb.from('businesses').select('id').eq('id', d.id).maybeSingle(); // RLS: your own business only
    if (!vis) return { error: 'Business not found' };
    const { data, error } = await supabaseAdmin().from('businesses').update(row).eq('id', d.id).select('id,slug').single();
    return error ? { error: error.message } : { id: data.id, slug: data.slug };
  }
  const admin = supabaseAdmin();
  const base = slugify(name);
  for (let n = 1; n < 20; n++) {
    const slug = n === 1 && !RESERVED.has(base) ? base : base + '-' + (n === 1 ? 2 : n);
    const { data: taken } = await admin.from('businesses').select('id').eq('slug', slug).maybeSingle();
    if (taken) continue;
    const { data, error } = await admin.from('businesses').insert({ ...row, owner: me.id, slug }).select('id,slug').single();
    if (!error) return { id: data.id, slug: data.slug };
    if (error.code !== '23505') return { error: error.message };
  }
  return { error: 'Could not create a unique link. Try a different name.' };
}

export async function uploadLogo(formData) {
  const { sb, me } = await getMe();
  if (!(can(me, 'create') || can(me, 'edit'))) return { error: 'Not allowed' };
  const id = String(formData.get('id') || '');
  const file = formData.get('file');
  if (!file || typeof file === 'string') return { error: 'No file' };
  if (!/^image\/(png|jpeg)$/.test(file.type)) return { error: 'Use a PNG or JPG file' };
  if (file.size > 2 * 1024 * 1024) return { error: 'Logo must be 2MB or smaller' };
  const { data: b } = await sb.from('businesses').select('id').eq('id', id).maybeSingle();
  if (!b) return { error: 'Business not found' };
  const admin = supabaseAdmin();
  const path = id + '-' + Date.now() + (file.type === 'image/png' ? '.png' : '.jpg');
  const up = await admin.storage.from('logos').upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: true });
  if (up.error) return { error: up.error.message };
  const url = admin.storage.from('logos').getPublicUrl(path).data.publicUrl;
  const { error } = await admin.from('businesses').update({ logo_url: url }).eq('id', id);
  return error ? { error: error.message } : { url };
}

export async function removeLogo(id) {
  const { sb, me } = await getMe();
  if (!(can(me, 'create') || can(me, 'edit'))) return { error: 'Not allowed' };
  const { data: b } = await sb.from('businesses').select('id').eq('id', id).maybeSingle();
  if (!b) return { error: 'Business not found' };
  await supabaseAdmin().from('businesses').update({ logo_url: null }).eq('id', id);
  return { ok: true };
}
