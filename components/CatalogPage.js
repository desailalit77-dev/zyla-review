'use client';
import Link from 'next/link';
import { useState } from 'react';
import { hue, dg, waLink } from '../lib/public-data-client';

function parse(cat) {
  return cat.split('\n').map((l) => { const a = l.split('|').map((s) => s.trim()); if (a.length < 3 || !a[1]) return null; const pr = parseFloat(a[2].replace(/[^0-9.]/g, '')); return { c: a[0] || 'Items', n: a[1], p: isNaN(pr) ? 0 : pr, d: a[3] || '' }; }).filter(Boolean);
}
const inr = (n) => '₹' + n.toLocaleString('en-IN');

export default function CatalogPage({ b, host }) {
  const p = b.prof, items = parse(p.cat), dark = `hsl(${hue(b.name)} 55% 17%)`;
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState('');
  const cats = ['All', ...new Set(items.map((x) => x.c))];
  const add = (k, d) => setCart((c) => ({ ...c, [k]: Math.max(0, (c[k] || 0) + d) }));
  let cnt = 0, tot = 0; items.forEach((x, k) => { const n = cart[k] || 0; cnt += n; tot += n * x.p; });
  const ql = q.trim().toLowerCase();
  const rows = []; let last = '';
  items.forEach((x, k) => {
    if (cat !== 'All' && x.c !== cat) return;
    if (ql && !(x.n + ' ' + x.d).toLowerCase().includes(ql)) return;
    if (x.c !== last) { rows.push(<h3 key={'h' + x.c + k} style={{ margin: '16px 0 0', fontSize: 17 }}>{x.c}</h3>); last = x.c; }
    const n = cart[k] || 0;
    rows.push(
      <div className="ci" key={k}>
        <div><b style={{ fontSize: 14 }}>{x.n}</b><div style={{ color: '#16a34a', fontWeight: 700, fontSize: 13, marginTop: 2 }}>{inr(x.p)}</div><div style={{ color: '#6b7280', fontSize: 12, marginTop: 4 }}>{x.d}</div></div>
        <div style={{ textAlign: 'center' }}><div className="im">🖼</div>
          {n ? <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 6 }}><button className="cadd" aria-label="Remove one" onClick={() => add(k, -1)}>−</button><b>{n}</b><button className="cadd" aria-label="Add one" onClick={() => add(k, 1)}>+</button></div>
            : <button className="cadd" onClick={() => add(k, 1)}>ADD +</button>}</div>
      </div>);
  });
  function order() {
    const lines = []; let t = 0;
    items.forEach((x, k) => { const n = cart[k] || 0; if (n) { lines.push(x.n + ' x ' + n + ' = ₹' + n * x.p); t += n * x.p; } });
    const link = waLink(p.wa, 'Hi, I would like to order:\n' + lines.join('\n') + '\nTotal: ₹' + t);
    if (!link) { setToast('This business has not added a WhatsApp number'); setTimeout(() => setToast(''), 2400); return; }
    window.open(link, '_blank', 'noopener');
  }
  return (
    <div className="cdw">
      <div style={{ background: dark, color: '#fff', padding: '14px 16px 16px', borderRadius: '0 0 22px 22px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link href={'/' + b.slug + '/card'} className="cback">Back</Link>
          {b.logo ? <img alt="" src={b.logo} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'contain', background: '#fff', flex: 'none' }} />
            : <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'grid', placeItems: 'center', fontWeight: 700, flex: 'none' }}>{b.name[0]}</div>}
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 800, fontSize: 15, textTransform: 'uppercase' }}>{b.name}</div>{p.addr && <div style={{ fontSize: 11, opacity: 0.85 }}>📍 {p.addr}</div>}</div>
          <a href={'tel:+91' + dg(b.mobile)} aria-label="Call" style={{ color: '#fff', textDecoration: 'none', background: 'rgba(255,255,255,.15)', borderRadius: '50%', width: 34, height: 34, display: 'grid', placeItems: 'center' }}>📞</a>
        </div>
        <input aria-label="Search for items" placeholder="Search for items..." autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: '100%', marginTop: 12, border: 0, borderRadius: 12, padding: '11px 14px', background: 'rgba(255,255,255,.18)', color: '#fff' }} />
      </div>
      <div style={{ padding: '12px 16px', flex: 1, color: '#1b1830' }}>
        {!p.custom && <p style={{ background: '#fff7df', color: '#8a6100', fontSize: 11, padding: '6px 10px', borderRadius: 8, margin: '0 0 10px' }}>Sample items shown. The business has not added its own items yet.</p>}
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.04em', color: '#6b7280', marginBottom: 8 }}>WHAT IS ON YOUR MIND?</div>
        <div>{cats.map((c) => <button key={c} type="button" className={'pch' + (cat === c ? ' on' : '')} style={cat === c ? { background: '#111827', borderColor: '#111827' } : null} onClick={() => setCat(c)}>{c}</button>)}</div>
        {rows.length ? rows : <p style={{ color: '#6b7280', textAlign: 'center', padding: '30px 0' }}>No items found. Try another word.</p>}
      </div>
      <div style={{ position: 'sticky', bottom: 0, background: '#fff' }}>
        {cnt ? <div style={{ padding: '10px 16px', borderTop: '1px solid #eee' }}><button className="btn" style={{ width: '100%', padding: 12, background: '#16a34a' }} onClick={order}>Send order on WhatsApp • {cnt} item{cnt > 1 ? 's' : ''} • {inr(tot)}</button></div>
          : <p style={{ textAlign: 'center', fontSize: 10, letterSpacing: '.12em', color: '#6b7280', margin: '14px 0' }}>POWERED BY {host.toUpperCase()}</p>}
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
