'use client';
import { useState } from 'react';
import { MAINS, allSubs, mainOf } from '../lib/business-types';

// Pick up to 3 business types: browse by main category or search, or add your own. det = categories detected from Google.
export default function TypePicker({ types, setTypes, det = [], say }) {
  const [main, setMain] = useState(() => mainOf(types[0]) || '');
  const [q, setQ] = useState('');
  const [custom, setCustom] = useState('');
  const sel = (t) => types.some((x) => x.toLowerCase() === t.toLowerCase());
  const tog = (t) => {
    if (sel(t)) return setTypes(types.filter((x) => x.toLowerCase() !== t.toLowerCase()));
    if (types.length >= 3) return say('You can add up to 3 types');
    setTypes([...types, t]);
  };
  const addCustom = () => {
    const v = custom.trim().slice(0, 40).replace(/,/g, ' '); if (!v) return;
    if (sel(v)) return say('Type already added');
    if (types.length >= 3) return say('You can add up to 3 types');
    setTypes([...types, v]); setCustom('');
  };
  const ql = q.trim().toLowerCase();
  const list = ql ? allSubs().filter((s) => s.n.toLowerCase().includes(ql) || s.main.toLowerCase().includes(ql)).slice(0, 14) : (MAINS.find((m) => m.name === main)?.subs || []);
  const chip = (t, key) => <button key={key || t} type="button" className={'chip' + (sel(t) ? ' on' : '')} aria-pressed={sel(t)} onClick={() => tog(t)}>{sel(t) ? '✓ ' : ''}{t}</button>;
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}><b>Business types (up to 3)</b><span style={{ color: 'var(--mu)' }}>{types.length}/3</span></div>
      {det.length > 0 && <div className="detbox"><small style={{ color: 'var(--pri)', fontWeight: 600 }}>Detected categories</small><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>{det.map((t) => chip(t, 'd' + t))}</div></div>}
      <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
        <select className="field" aria-label="Main category" style={{ flex: '1 1 200px' }} value={main} onChange={(e) => { setMain(e.target.value); setQ(''); }}>
          <option value="">Choose a main category...</option>
          {MAINS.map((m) => <option key={m.name} value={m.name}>{m.name}</option>)}
        </select>
        <input className="field" style={{ flex: '1 1 160px' }} placeholder="Or search (e.g. salon, dental)" aria-label="Search business types" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {list.length > 0 && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>{list.map((s) => chip(s.n))}</div>}
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <input className="field" placeholder="Not in the list? Add your own type" aria-label="Custom business type" value={custom} onChange={(e) => setCustom(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustom())} />
        <button type="button" className="btn ghost" aria-label="Add custom type" disabled={types.length >= 3} onClick={addCustom}>+ Add</button>
      </div>
      {types.length > 0 && <><p className="wh" style={{ marginTop: 10 }}>Selected types:</p><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
        {types.map((t) => <span key={t} className="tag" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', padding: '4px 10px', color: 'var(--pri)' }}>{t}<button type="button" aria-label={'Remove ' + t} onClick={() => setTypes(types.filter((x) => x !== t))} style={{ border: 0, background: 'none', color: 'var(--mu)', padding: 0, cursor: 'pointer' }}>✕</button></span>)}</div></>}
    </>
  );
}
