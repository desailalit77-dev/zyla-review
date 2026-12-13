'use server';
import { revalidatePath } from 'next/cache';
import { getMe, can } from '../lib/auth';
import { supabaseAdmin } from '../lib/supabase/admin';
import { tabsFor, PLAN_TYPES, RS_DEF, LANG_OPTS, PF, RESERVED } from '../lib/edit-config';

const normUrl = (u) => { u = String(u || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') && x.hostname.includes('.') ? x.href : ''; } catch (e) { return ''; } };
const str = (v, n) => String(v ?? '').trim().slice(0, n);

export async function saveEdit(id, E) {
  const { sb, me } = await getMe();
  const { data: cur } = await sb.from('businesses').select('*').eq('id', id).maybeSingle();
  if (!cur) return { error: 'Business not found' };
  const tabs = tabsFor(can(me, 'all'), can(me, 'edit'), can(me, 'payment'), can(me, 'delivery')).map((t) => t[0]);
  const has = (k) => tabs.includes(k);
  const patch = {}, settings = { ...(cur.settings || {}) }, profile = { ...(cur.profile || {}) };
  const admin = supabaseAdmin();

  if (has('details')) {
    const name = str(E.name, 120), mobile = String(E.mobile || '').replace(/\D/g, '').slice(-10), slug = str(E.slug, 60).toLowerCase();
    const types = (E.types || []).map((t) => str(t, 40)).filter(Boolean).slice(0, 3);
    if (!name) return { error: 'Enter the business name' };
    if (mobile.length < 10) return { error: 'Enter a 10-digit mobile number' };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return { error: 'Slug can have lowercase letters, numbers and single hyphens only' };
    if (RESERVED.includes(slug)) return { error: 'This slug is reserved. Choose another one' };
    if (!types.length) return { error: 'Add at least one business type' };
    if (slug !== cur.slug) { const { data: t } = await admin.from('businesses').select('id').eq('slug', slug).neq('id', id).maybeSingle(); if (t) return { error: 'This slug is already used by another business' }; }
    Object.assign(patch, { name, mobile, slug, category: types.join(', '), address: str(E.address, 300) || null, mode: ['review', 'card', 'catalog'].includes(E.mode) ? E.mode : 'review' });
    profile.hl = str(E.hl, 120);
  }
  if (has('google')) { patch.place_id = str(E.pid, 200) || null; settings.gn = str(E.gn, 120); settings.ga = str(E.ga, 300); }
  if (has('kw')) settings.kw = (E.kw || []).map((k) => str(k, 80)).filter(Boolean).slice(0, 60);
  if (has('review')) {
    const r = E.rs || {}, n = { ...RS_DEF };
    if (r.stars === 'on' || r.stars === 'off') n.stars = r.stars;
    if (['random', 'short', 'medium', 'long'].includes(r.len)) n.len = r.len;
    ['cl', 'sl'].forEach((k) => { n[k] = str(r[k], 80); });
    ['group', 'all', 'nolang', 'detail'].forEach((k) => { n[k] = r[k] ? 1 : 0; });
    const l = (r.langs || []).filter((x) => LANG_OPTS.some((y) => y[0] === x)); n.langs = l.length ? l : RS_DEF.langs;
    const bg = str(r.bg, 500); if (bg && !normUrl(bg)) return { error: 'Enter a full web link for the background image' }; n.bg = bg ? normUrl(bg) : '';
    settings.rs = n;
  }
  if (has('card')) {
    const p = E.prof || {};
    for (const [k, label] of PF.map((f) => [f[0], f[1]])) {
      let v = str(p[k], 200);
      if (['ig', 'fb', 'yt', 'ch', 'web'].includes(k) && v) { const u = normUrl(v); if (!u) return { error: 'Check the ' + label.toLowerCase() + '. Enter a full web link' }; v = u; }
      if (k === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return { error: 'Enter a valid email' };
      if (k === 'upi' && v && !/^[\w.\-]+@[\w.\-]+$/.test(v)) return { error: 'Enter a valid UPI ID like name@bank' };
      profile[k] = v;
    }
    profile.cat = str(p.cat, 8000);
    profile.color = /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : '';
  }
  if (has('notes')) { patch.note = str(E.note, 2000) || null; patch.awb = str(E.awb, 60) || null; }
  const planOk = has('plan');
  if (planOk) {
    if (!PLAN_TYPES.includes(E.plan_type)) return { error: 'Choose a plan' };
    const amt = Math.round(Number(E.amount || 0));
    if (!(amt >= 0) || amt > 10000000) return { error: 'Enter a valid amount' };
    if (E.expires_at && !/^\d{4}-\d{2}-\d{2}$/.test(E.expires_at)) return { error: 'Enter a valid expiry date' };
    Object.assign(patch, { plan_type: E.plan_type, amount: amt, amount_note: str(E.amount_note, 500) || null });
    if (E.expires_at) patch.expires_at = E.expires_at;
  }
  patch.settings = settings; patch.profile = profile;
  // Visibility was already checked by the select above (RLS). Plan and notes are also editable by Accounts/Delivery,
  // who are not the owner, so the write itself uses the server-side client.
  const { data: done, error } = await admin.from('businesses').update(patch).eq('id', id).select('id').maybeSingle();
  if (error) return { error: error.message };
  if (!done) return { error: 'Nothing was updated. The business could not be found.' };
  revalidatePath('/'); revalidatePath('/businesses/' + id + '/edit');
  return { ok: true, slug: patch.slug || cur.slug };
}
