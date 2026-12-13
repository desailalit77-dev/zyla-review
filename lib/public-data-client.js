export const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
export const dg = (n) => String(n || '').replace(/\D/g, '').slice(-10);
export const waLink = (n, m) => { const d = dg(n); return d.length === 10 ? 'https://wa.me/91' + d + '?text=' + encodeURIComponent(m) : ''; };
export function normUrl(u) {
  u = String(u || '').trim(); if (!u) return '';
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { const x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') && x.hostname.includes('.') ? x.href : ''; } catch (e) { return ''; }
}
