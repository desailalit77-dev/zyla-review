'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveEdit } from '../app/edit-actions';
import { uploadLogo, removeLogo } from '../app/wizard-actions';
import { PLAN_TYPES, LANG_OPTS, PF } from '../lib/edit-config';
import { pubServices } from '../lib/review-text';
import { downloadSticker } from '../lib/sticker';

function Field({ label, hint, children }) { return <><label className="el">{label}</label>{children}{hint && <p className="wh">{hint}</p>}</>; }

export default function EditForm({ initial, tabs, startTab, baseUrl, googleOn, canCreate }) {
  const router = useRouter();
  const [E, setE] = useState(initial);
  const [tab, setTab] = useState(tabs.some((t) => t[0] === startTab) ? startTab : tabs[0][0]);
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);
  const [newType, setNewType] = useState('');
  const [kwIn, setKwIn] = useState('');
  const [sug, setSug] = useState([]);
  const [chg, setChg] = useState(false);
  const [gq, setGq] = useState('');
  const [gres, setGres] = useState([]);
  const [gp, setGp] = useState('');
  const [json, setJson] = useState(null);
  const fileRef = useRef(null);
  const timer = useRef(null);
  const set = (k, v) => setE((e) => ({ ...e, [k]: v }));
  const setRs = (k, v) => setE((e) => ({ ...e, rs: { ...e.rs, [k]: v } }));
  const setProf = (k, v) => setE((e) => ({ ...e, prof: { ...e.prof, [k]: v } }));
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(''), 2600); };
  const host = (() => { try { return new URL(baseUrl).host; } catch (e) { return baseUrl; } })();
  useEffect(() => { const f = (e) => { if (e.key === 'Escape') setJson(null); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);

  async function save() {
    setBusy(true); const r = await saveEdit(E.id, E); setBusy(false);
    if (r?.error) return say(r.error);
    say('Changes saved'); router.refresh();
  }
  function pickLogo(e) {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!/^image\/(png|jpe?g|svg\+xml)$/.test(f.type)) return say('Use a PNG, JPG or SVG file');
    if (f.size > 2 * 1024 * 1024) return say('This logo is larger than 2MB. Please choose a file up to 2MB.');
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = async () => {
      const s = Math.min(1, 240 / Math.max(im.width || 240, im.height || 240)), c = document.createElement('canvas');
      c.width = Math.round((im.width || 240) * s); c.height = Math.round((im.height || 240) * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      const type = f.type === 'image/png' || f.type === 'image/svg+xml' ? 'image/png' : 'image/jpeg';
      const blob = await new Promise((r) => c.toBlob(r, type, 0.9));
      const fd = new FormData(); fd.append('id', E.id); fd.append('file', new File([blob], 'logo', { type }));
      const r = await uploadLogo(fd); r.error ? say(r.error) : set('logo_url', r.url);
    };
    im.onerror = () => say('Could not read this image'); im.src = url;
  }
  const addType = () => { const v = newType.trim(); if (!v) return; if (E.types.length >= 3) return say('You can add up to 3 types'); if (E.types.some((t) => t.toLowerCase() === v.toLowerCase())) return say('Type already added'); set('types', [...E.types, v]); setNewType(''); };

  function gSearch(v) {
    setGq(v); clearTimeout(timer.current);
    if (v.trim().length < 2 || !googleOn) return setGres([]);
    timer.current = setTimeout(async () => { try { setGres((await (await fetch('/api/places/search?q=' + encodeURIComponent(v))).json()).items || []); } catch (e) { setGres([]); } }, 300);
  }
  async function gPick(p) {
    setGres([]);
    try { const d = await (await fetch('/api/places/details?id=' + encodeURIComponent(p.id))).json(); if (d.error) return say('Could not load details from Google'); setE((e) => ({ ...e, pid: d.id, gn: d.name || p.name, ga: d.address || p.addr })); setChg(false); say('Google business linked'); } catch (e) { say('Could not load details from Google'); }
  }
  const gUse = () => { const v = gp.trim(); if (v.length < 10) return say('Paste a valid Google Place ID'); setE((e) => ({ ...e, pid: v, gn: e.gn || e.name })); setChg(false); say('Place ID linked'); };

  const kwAdd = () => {
    const v = kwIn.trim().replace(/\s+/g, ' '); if (!v) return;
    if (v.split(' ').length > 8) return say('Use 8 words or fewer');
    if (E.kw.some((k) => k.toLowerCase() === v.toLowerCase())) return say('Keyword already added');
    set('kw', [...E.kw, v]); setKwIn('');
  };
  const kwMove = (a, b) => { if (a === b || a < 0 || b < 0 || a >= E.kw.length || b >= E.kw.length) return; const x = [...E.kw]; const [m] = x.splice(a, 1); x.splice(b, 0, m); set('kw', x); };
  const kwGen = () => { const l = pubServices({ category: E.types.join(', '), kw: [] }).filter((s) => !E.kw.some((k) => k.toLowerCase() === s.toLowerCase())); setSug(l); if (!l.length) say('No new suggestions'); };

  const Sw = ({ label, k }) => <button type="button" role="switch" aria-checked={!!E.rs[k]} className="swr" onClick={() => setRs(k, E.rs[k] ? 0 : 1)}><span>{label}</span><i className={'swk' + (E.rs[k] ? ' on' : '')} /></button>;
  const Seg = ({ k, list }) => list.map(([v, l, h]) => <button key={v} type="button" className={'chip' + (E.rs[k] === v ? ' on' : '')} aria-pressed={E.rs[k] === v} onClick={() => setRs(k, v)}>{l}{h && <small style={{ opacity: 0.8 }}> {h}</small>}</button>);
  function applyJson() {
    let o; try { o = JSON.parse(json); } catch (e) { return say('This is not valid JSON'); }
    if (!o || typeof o !== 'object' || Array.isArray(o)) return say('Use a JSON object');
    const n = { ...E.rs };
    if (o.stars === 'on' || o.stars === 'off') n.stars = o.stars;
    if (['random', 'short', 'medium', 'long'].includes(o.len)) n.len = o.len;
    ['cl', 'sl', 'bg'].forEach((k) => { if (typeof o[k] === 'string') n[k] = o[k]; });
    ['group', 'all', 'nolang', 'detail'].forEach((k) => { if (o[k] != null) n[k] = o[k] ? 1 : 0; });
    if (Array.isArray(o.langs)) { const l = o.langs.filter((x) => LANG_OPTS.some((y) => y[0] === x)); if (l.length) n.langs = l; }
    set('rs', n); setJson(null); say('Settings applied');
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <button className="btn ghost" aria-label="Back to dashboard" onClick={() => router.push('/')}>←</button>
        {E.logo_url ? <img alt="" src={E.logo_url} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'contain', background: '#fff', border: '1px solid var(--line)' }} /> : <div className="llogo" style={{ width: 36, height: 36, background: 'var(--pri)' }}>{initial.name[0]}</div>}
        <div><b style={{ fontSize: 16 }}>Edit business</b><div style={{ color: 'var(--pri)', fontSize: 12 }}>{initial.name}</div></div>
      </div>
      <div className="tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={'tbtn' + (tab === k ? ' on' : '')} onClick={() => { setTab(k); try { history.replaceState(null, '', '?tab=' + k); } catch (e) {} }}>{l}</button>)}</div>
      <div className="panel" style={{ maxWidth: 720, overflow: 'visible' }}>
        {tab === 'details' && <>
          <h3 style={{ margin: 0 }}>Business details</h3>
          <Field label="Business name"><input className="field" value={E.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <Field label="Headline / slogan" hint="A short tagline shown under your business name on the digital card"><input className="field" value={E.hl} placeholder="e.g. Fresh baked with love since 1995" onChange={(e) => set('hl', e.target.value)} /></Field>
          <Field label="Address"><textarea className="field" rows={3} value={E.address} onChange={(e) => set('address', e.target.value)} style={{ resize: 'vertical' }} /></Field>
          <Field label="Mobile number" hint="Contact number for this business"><input className="field" type="tel" value={E.mobile} onChange={(e) => set('mobile', e.target.value)} /></Field>
          <Field label="Link slug" hint="Lowercase letters, numbers and hyphens only. Must be unique. Changing this breaks old links and printed QR codes.">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span className="mu" style={{ fontSize: 12 }}>{host}/</span><input className="field" value={E.slug} onChange={(e) => set('slug', e.target.value.toLowerCase())} /></div></Field>
          <Field label="What the main link opens" hint="Review page: AI review page with the Google review button. Digital card or Catalog: the main link opens that page instead.">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{[['review', 'Review page'], ['card', 'Digital card'], ['catalog', 'Catalog']].map(([k, l]) => <button key={k} type="button" className={'chip' + (E.mode === k ? ' on' : '')} aria-pressed={E.mode === k} onClick={() => set('mode', k)}>{l}</button>)}</div></Field>
          <div className="el">Business logo (for stickers)</div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <input ref={fileRef} type="file" hidden accept="image/png,image/jpeg,image/svg+xml" onChange={pickLogo} />
            {E.logo_url && <img alt="Current logo" src={E.logo_url} style={{ width: 52, height: 52, objectFit: 'contain', border: '1px solid var(--line)', borderRadius: 8, background: '#fff' }} />}
            {canCreate && <button className="btn ghost" onClick={() => fileRef.current.click()}>Upload logo</button>}
            {E.logo_url && canCreate && <button className="btn ghost" onClick={async () => { await removeLogo(E.id); set('logo_url', ''); }}>Remove</button>}
          </div>
          <p className="wh">PNG, JPG or SVG. Max 2MB. Logo changes are saved straight away.</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}><b style={{ fontSize: 13 }}>Business types (select up to 3)</b><span className="mu">{E.types.length}/3</span></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>{E.types.map((t) => <span key={t} className="tag" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', padding: '4px 10px', color: 'var(--pri)' }}>{t}<button aria-label={'Remove ' + t} onClick={() => set('types', E.types.filter((x) => x !== t))} style={{ border: 0, background: 'none', color: 'var(--mu)', padding: 0, cursor: 'pointer' }}>✕</button></span>)}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}><input className="field" placeholder="Add custom business type..." aria-label="Custom business type" value={newType} onChange={(e) => setNewType(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addType())} /><button className="btn ghost" aria-label="Add type" onClick={addType}>+</button></div>
        </>}
        {tab === 'google' && <>
          <h3 style={{ margin: 0 }}>Google Business</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 8px' }}><b style={{ fontSize: 12 }}>Linked Google Business</b><button className="btn ghost sm" onClick={() => setChg(!chg)}>{chg ? 'Cancel' : 'Change'}</button></div>
          {E.pid ? <div style={{ background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 10, padding: '10px 12px' }}><b>{E.gn || E.name}</b><div className="mu" style={{ fontSize: 12 }}>{E.ga}</div><div className="mu" style={{ fontSize: 11, marginTop: 4, wordBreak: 'break-all' }}>Place ID: {E.pid}</div></div> : <p className="wh" style={{ margin: 0 }}>No Google business is linked.</p>}
          {chg && <>
            <Field label="Search your business on Google"><input className="field" autoComplete="off" disabled={!googleOn} placeholder={googleOn ? 'Search your business on Google...' : 'Google search is not set up yet'} value={gq} onChange={(e) => gSearch(e.target.value)} /></Field>
            <div style={{ marginTop: 6 }}>{gres.map((p) => <button key={p.id} type="button" className="sgi" style={{ border: '1px solid var(--line)', borderRadius: 10, marginBottom: 4, background: 'var(--bg)' }} onClick={() => gPick(p)}><b>{p.name}</b><small>{p.addr}</small></button>)}</div>
            <Field label="Or paste a Google Place ID"><div style={{ display: 'flex', gap: 8 }}><input className="field" placeholder="Paste Google Place ID" value={gp} onChange={(e) => setGp(e.target.value)} /><button className="btn ghost" onClick={gUse}>Use ID</button></div></Field>
          </>}
        </>}
        {tab === 'kw' && <>
          <h3 style={{ margin: 0 }}>Keywords</h3>
          <div style={{ marginTop: 16, fontSize: 12 }}><b>Selected keywords ({E.kw.length})</b>{E.kw.length < 6 && <span style={{ color: 'var(--bad)' }}> Need {6 - E.kw.length} more</span>}</div>
          <div style={{ marginTop: 8 }}>{E.kw.length ? E.kw.map((k, i) => <span key={k} className="kwc" draggable tabIndex={0} title="Drag to reorder. Alt + arrow keys also move it." onDragStart={(e) => e.dataTransfer.setData('text/plain', String(i))} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); kwMove(+e.dataTransfer.getData('text/plain'), i); }} onKeyDown={(e) => { if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); kwMove(i, i - 1); } if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); kwMove(i, i + 1); } }}>⠿ {k}<button aria-label={'Remove ' + k} onClick={() => set('kw', E.kw.filter((x) => x !== k))}>✕</button></span>) : <p className="wh" style={{ margin: 0 }}>No keywords yet. Until you add some, the review page uses suggestions based on the business type.</p>}</div>
          {E.kw.length > 1 && <p className="wh">Drag keywords to reorder them</p>}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}><label className="el" style={{ margin: 0 }}>Add custom keyword (max 8 words)</label><span className="wh" style={{ margin: 0 }}>{kwIn.trim().split(/\s+/).filter(Boolean).length}/8</span></div>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}><input className="field" placeholder="e.g. Great ambience" value={kwIn} onChange={(e) => setKwIn(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), kwAdd())} /><button className="btn" aria-label="Add keyword" onClick={kwAdd}>+</button></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}><button className="btn ghost" onClick={kwGen}>Generate suggestions</button><button className="btn ghost" onClick={() => say('Keywords from reviews needs Google reviews access. It is added in a later step')}>Keywords from reviews</button></div>
          {sug.length > 0 ? <><p className="wh" style={{ marginTop: 12 }}>Tap a suggestion to add it.</p><div>{sug.map((s) => <button key={s} type="button" className="chip" style={{ borderStyle: 'dashed', marginRight: 6, marginBottom: 6 }} onClick={() => { set('kw', [...E.kw, s]); setSug(sug.filter((x) => x !== s)); }}>+ {s}</button>)}</div></> : <p className="wh" style={{ textAlign: 'center', marginTop: 16 }}>Tap the buttons above to get keyword suggestions.</p>}
        </>}
        {tab === 'review' && <>
          <h3 style={{ margin: 0 }}>Review settings</h3>
          <div className="el">Star rating selection</div><p className="wh" style={{ margin: '0 0 8px' }}>Let customers pick a star rating before the review draft is written. Enabled is recommended, so the draft matches what the customer really felt.</p>
          <div style={{ display: 'flex', gap: 8 }}><Seg k="stars" list={[['on', 'Enabled'], ['off', 'Disabled']]} /></div>
          <div className="el">Review length</div><p className="wh" style={{ margin: '0 0 8px' }}>Controls how long the suggested drafts are. Lengths are approximate until the AI backend is connected.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Seg k="len" list={[['random', 'Random', '(mixed lengths)'], ['short', 'Short', '(15-25 words)'], ['medium', 'Medium', '(25-45 words)'], ['long', 'Long', '(45-70 words)']]} /></div>
          <div style={{ border: '1px solid var(--line)', borderRadius: 12, padding: 14, marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><b style={{ fontSize: 13 }}>Review page settings</b><button className="btn ghost sm" onClick={() => setJson(JSON.stringify(E.rs, null, 2))}>Advanced JSON</button></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
              <div><label className="el">Category label</label><input className="field" placeholder="Select category" value={E.rs.cl} onChange={(e) => setRs('cl', e.target.value)} /></div>
              <div><label className="el">Services / keywords label</label><input className="field" placeholder="Select services to highlight" value={E.rs.sl} onChange={(e) => setRs('sl', e.target.value)} /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 8, marginTop: 12 }}><Sw label="Group keywords into categories" k="group" /><Sw label='Show all keywords (no "More services")' k="all" /><Sw label="Hide language selector" k="nolang" /><Sw label="Generate detailed reviews" k="detail" /></div>
            <Field label="Background image URL" hint="Leave everything empty or off to reset the review page to defaults."><input className="field" placeholder="https://..." value={E.rs.bg} onChange={(e) => setRs('bg', e.target.value)} /></Field>
          </div>
          <div className="el">Review language style</div><p className="wh" style={{ margin: '0 0 8px' }}>Preferred language styles for AI-written drafts. Select more than one for a random mix.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{LANG_OPTS.map(([k, l, d]) => { const on = E.rs.langs.includes(k); return <button key={k} type="button" className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={() => { if (on && E.rs.langs.length === 1) return say('Keep at least one language'); setRs('langs', on ? E.rs.langs.filter((x) => x !== k) : [...E.rs.langs, k]); }}>{on ? '✓ ' : ''}{l} <small style={{ opacity: 0.8 }}>({d})</small></button>; })}</div>
        </>}
        {tab === 'plan' && <>
          <h3 style={{ margin: 0 }}>Plan and payment</h3>
          <Field label="Plan type" hint="Change the active plan for this business"><select className="field" value={E.plan_type} onChange={(e) => set('plan_type', e.target.value)}>{PLAN_TYPES.map((p) => <option key={p}>{p}</option>)}</select></Field>
          <Field label="Plan expiry date" hint="Set or update the plan expiration date"><input className="field" type="date" value={E.expires_at} onChange={(e) => set('expires_at', e.target.value)} /></Field>
          <Field label="Amount received from customer (₹)" hint="Actual amount collected (after any discount). Partner commission is calculated on this amount."><input className="field" type="number" min="0" placeholder="e.g. 1500" value={E.amount} onChange={(e) => set('amount', e.target.value)} /></Field>
          <Field label="Amount received note"><textarea className="field" rows={3} placeholder="e.g. Paid by UPI, ₹500 discount given, balance on delivery" value={E.amount_note} onChange={(e) => set('amount_note', e.target.value)} style={{ resize: 'vertical' }} /></Field>
        </>}
        {tab === 'notes' && <>
          <h3 style={{ margin: 0 }}>Notes and delivery</h3>
          <Field label="Note" hint="Internal note. Not visible to customers."><textarea className="field" rows={3} placeholder="Add a private note about this business (e.g. follow-up reminders, special instructions)" value={E.note} onChange={(e) => set('note', e.target.value)} style={{ resize: 'vertical' }} /></Field>
          <Field label="AWB tracking number" hint="Courier AWB used in the welcome WhatsApp tracking link."><input className="field" placeholder="e.g. 281353893" value={E.awb} onChange={(e) => set('awb', e.target.value)} /></Field>
        </>}
        {tab === 'card' && <>
          <h3 style={{ margin: 0 }}>Card and catalog</h3><p className="wh">Links left empty show "Not added yet" on the customer card.</p>
          {PF.map(([k, l, t, ph]) => <Field key={k} label={l}><input className="field" type={t} placeholder={ph} value={E.prof[k]} onChange={(e) => setProf(k, e.target.value)} /></Field>)}
          <Field label="Card colour" hint="Header and bottom bar colour of the digital card. Leave unset for the default blue."><div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><input type="color" aria-label="Card colour" value={E.prof.color || '#2878b9'} onChange={(e) => setProf('color', e.target.value)} style={{ width: 48, height: 36, border: 0, background: 'none' }} />{E.prof.color && <button className="btn ghost sm" onClick={() => setProf('color', '')}>Reset</button>}</div></Field>
          <Field label="Catalog items" hint="One item per line: Category | Item name | Price | Description. Leave empty to show sample items."><textarea className="field" rows={7} placeholder="Category | Item name | Price | Description" value={E.prof.cat} onChange={(e) => setProf('cat', e.target.value)} style={{ resize: 'vertical' }} /></Field>
        </>}
      </div>
      <div style={{ maxWidth: 720, display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 14 }}>
        <a className="btn ghost" href={'/' + initial.slug} target="_blank" rel="noopener noreferrer">Open public page</a>
        <button className="btn ghost" onClick={() => { const m = initial.mode, l = m === 'catalog' ? baseUrl + '/catalog/' + initial.slug : m === 'card' ? baseUrl + '/' + initial.slug + '/card' : baseUrl + '/' + initial.slug; downloadSticker({ name: initial.name, slug: initial.slug, link: l, baseUrl, logo: initial.logo_url }).then(() => say('Sticker downloaded')); }}>Download sticker</button>
        <button className="btn" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save changes'}</button>
      </div>
      {json !== null && <div className="mw" onMouseDown={(e) => e.target === e.currentTarget && setJson(null)}><div className="panel mbox"><h3>Advanced JSON</h3><p className="wh" style={{ margin: '0 0 8px' }}>Edit the review page settings as JSON. Unknown keys are ignored.</p><textarea className="field" aria-label="Settings JSON" rows={14} value={json} onChange={(e) => setJson(e.target.value)} style={{ fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 12 }} /><div className="mact"><button className="btn ghost" onClick={() => setJson(null)}>Cancel</button><button className="btn" onClick={applyJson}>Apply</button></div></div></div>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
