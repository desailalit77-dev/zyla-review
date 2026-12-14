import { SHARED, GROUPS, KIND, KW, UNI } from './review-parts';
import { keywordsFor, subKind } from './business-types';
const SVC = [[/electronic|appliance|mobile/, ['Home appliances', 'Air conditioners', 'Refrigerators', 'Washing machines', 'Televisions', 'Mobile accessories']], [/jewel/, ['Gold jewellery', 'Silver jewellery', 'Diamond jewellery', 'Custom designs', 'Repairs']], [/cloth|fabric|garment/, ['Fabrics', 'Suits', 'Sarees', 'Tailoring']], [/sweet|dairy|bakery|snack|mithai/, ['Sweets', 'Snacks', 'Bakery items', 'Fresh dairy', 'Gift boxes']], [/hospital|clinic|dental|health/, ['Consultation', 'Treatment', 'Staff behaviour', 'Cleanliness', 'Appointment']], [/restaurant|food|cafe/, ['Food quality', 'Service', 'Ambience', 'Value for money']], [/salon|spa|beauty/, ['Haircut', 'Facial', 'Spa', 'Bridal makeup']], [/optic|eye/, ['Eye test', 'Frames', 'Lenses']], [/civil|infrastructure|engineering|construction/, ['Planning', 'Construction', 'Quality of work', 'On-time delivery']]];

export function pubServices(b) {
  const out = [], seen = {};
  const add = (s) => { s = String(s).trim(); if (s && !seen[s.toLowerCase()]) { seen[s.toLowerCase()] = 1; out.push(s); } };
  if (b.kw?.length) { b.kw.forEach(add); return out; }
  const types = (b.category || '').split(',').map((x) => x.trim()).filter(Boolean);
  keywordsFor(types).forEach(add);
  if (out.length >= 4) return out.slice(0, 12);
  const key = (b.category || '').toLowerCase();
  SVC.forEach((r) => { if (r[0].test(key)) r[1].forEach(add); });
  (b.category || '').split(',').forEach(add);
  if (out.length < 4) ['Service', 'Quality', 'Staff behaviour', 'Pricing', 'Cleanliness'].forEach(add);
  return out;
}

// Drafts are assembled from parts: opener + aspect (specific to the kind of business) + feeling + closer (+ extra line).
// Only the customer's own selections are used (business name, chosen services); parts are generic qualities,
// never invented names, prices, dates or results. See review-parts.js for the content.
const JOIN = { en: ' and ', hi: ' और ', gu: ' અને ' };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function kindOf(b) {
  for (const t of String(b.category || '').split(',')) { const k = subKind(t); if (k) return k; }
  const hit = (txt) => { const t = String(txt || ''); const g = GROUPS.find((x) => x.re.test(t)); return g ? g.id : ''; };
  return hit(b.category) || hit(b.name) || 'general';
}

// Maps v to one distinct combination (mixed radix over the part lists) so regenerating never repeats until all are used.
function digits(v, sizes) {
  const N = sizes.reduce((a, c) => a * c, 1);
  let K = 7919; while (gcd(K, N) !== 1) K += 2;
  let i = (Math.abs(v) * K) % N; const out = [];
  for (const sz of sizes) { out.push(i % sz); i = Math.floor(i / sz); }
  return out;
}

// Lower-case the first letter of a keyword inside a sentence, but keep brand-like words (WhatsApp, AC, LED) as typed.
const lc = (w) => (/[A-Z]/.test(w.slice(1)) ? w : w.charAt(0).toLowerCase() + w.slice(1));
const list3 = (arr, L) => (arr.length === 1 ? arr[0] : arr.slice(0, -1).join(', ') + JOIN[L] + arr[arr.length - 1]);

export function genReview(b, { stars, lang, sel, all, v }) {
  const rs = b.rs || {}, st = rs.stars === 'off' ? 5 : stars, band = st >= 4 ? 'p' : st === 3 ? 'm' : 'l';
  const L = SHARED[lang] ? lang : 'en', Sh = SHARED[L], K = KIND[kindOf(b)][L];
  const names = sel.map((k) => (L === 'en' ? lc(all[k]) : all[k]));
  // Draft = opener + keyword sentence(s) + aspect(s) + feeling + closer. Every keyword the customer selected is named.
  const aspects = K[band].concat(UNI[L][band]), feel = Sh.f[band], close = Sh.c[band], openers = Sh.oN;
  const pool = KW[L][band], more = KW[L][band + 'm'];
  const A = aspects.length;
  const [io, ia, jf, jc, jk, jb] = digits(v, [openers.length, A, feel.length, close.length, pool.length, A - 1]);
  const ib = jb >= ia ? jb + 1 : jb; // a second, different aspect
  const cnt = rs.detail ? 2 : rs.len === 'short' ? 0 : rs.len === 'medium' ? 1 : rs.len === 'long' ? 2 : v % 3 === 0 ? 1 : 2;
  const extras = band === 'p' ? Sh.x : Sh.xn;
  const fill = (t) => t.split('{n}').join(b.name);
  const parts = [fill(openers[io])];
  if (names.length) {
    for (let c = 0; c * 3 < names.length; c++) {
      const tpl = c === 0 ? pool[jk] : more[(jk + c) % more.length];
      parts.push(tpl.split('{k}').join(list3(names.slice(c * 3, c * 3 + 3), L)));
    }
    if (cnt >= 2) parts.push(aspects[ia]);
    if (cnt >= 1) parts.push(feel[jf]);
    if (cnt >= 2) parts.push(close[jc]);
    if (rs.detail || rs.len === 'long') parts.push(aspects[ib]);
  } else {
    parts.push(aspects[ia]);
    if (cnt >= 2) parts.push(aspects[ib]);
    if (cnt >= 1) parts.push(feel[jf]);
    if (cnt >= 2) parts.push(close[jc]);
  }
  if (rs.detail || rs.len === 'long') parts.push(extras[(io + ia + jf) % extras.length]);
  return parts.join(' ');
}
