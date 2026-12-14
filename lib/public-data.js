import { notFound, redirect } from 'next/navigation';
import { isExpired } from './expiry';
import { supabaseAdmin } from './supabase/admin';

export const HRS = 'Mon - Sun: 10:00 AM - 10:00 PM';
export const CAT_DEF = 'Collection | Everyday Essential | 499 | Sample item. Replace with your own details\nCollection | Premium Collection | 999 | Sample item. Replace with your own details\nCollection | Gift Selection | 699 | Sample item. Replace with your own details';

// Only fields that are meant to be public. Never return owner, notes, payment info.
export async function getPublicBiz(slug) {
  const clean = String(slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
  const { data: b } = await supabaseAdmin()
    .from('businesses')
    .select('name,category,logo_url,address,mobile,place_id,mode,slug,status,expires_at,settings,profile')
    .eq('slug', clean).maybeSingle();
  if (!b || b.status === 'inactive') notFound();
  // Switch on in Vercel/hosting env (ENFORCE_EXPIRY=1) when you want expired trials and plans to stop showing.
  if (process.env.ENFORCE_EXPIRY === '1' && isExpired(b)) redirect('/expired');
  const p = b.profile || {};
  const hasCat = !!(p.cat && String(p.cat).trim());
  return {
    name: b.name, hl: p.hl || '', category: b.category, logo: b.logo_url || '', slug: b.slug, mode: b.mode, pid: b.place_id || '',
    mobile: b.mobile, rs: b.settings?.rs || {}, kw: b.settings?.kw || [],
    prof: { hrs: p.hrs || HRS, addr: b.address || p.addr || '', wa: p.wa || b.mobile, email: p.email || '', web: p.web || '', ig: p.ig || '', fb: p.fb || '', yt: p.yt || '', ch: p.ch || '', upi: p.upi || '', color: /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : '', cat: hasCat ? p.cat : CAT_DEF, custom: hasCat },
  };
}

export function normUrl(u) {
  u = String(u || '').trim(); if (!u) return '';
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') && x.hostname.includes('.') ? x.href : ''; } catch (e) { return ''; }
}
export const dg = (n) => String(n || '').replace(/\D/g, '').slice(-10);
export const waLink = (n, m) => { const d = dg(n); return d.length === 10 ? 'https://wa.me/91' + d + '?text=' + encodeURIComponent(m) : ''; };
export const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
