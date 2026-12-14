'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveBusiness, uploadLogo, removeLogo } from '../app/wizard-actions';
import { qrDots, downloadSticker } from '../lib/sticker';
import { fillTemplate, DEMO_DEF } from '../lib/templates';
import { reviewLink } from '../lib/qr-link';

const STEPS = ['Business info', 'Save', 'Upload logo', 'Confirm'];

function links(base, b) {
  const review = base + '/' + b.slug, card = base + '/' + b.slug + '/card', catalog = base + '/catalog/' + b.slug;
  return { review, card, catalog, qr: reviewLink(base, b), main: b.mode === 'catalog' ? catalog : b.mode === 'card' ? card : review };
}
function shareMsg(base, b, tpl, name) {
  const l = links(base, b);
  if (b.mode === 'catalog') return 'Catalog demo :- ' + l.catalog;
  if (b.mode === 'card') return 'Digital card demo :- ' + l.card + '\n\nCatalog demo :- ' + l.catalog;
  return fillTemplate(tpl || DEMO_DEF, { name, review: l.review, card: l.card, catalog: l.catalog });
}

export default function Wizard({ baseUrl, googleOn, demoTemplate }) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState('');
  const [q, setQ] = useState('');
  const [pin, setPin] = useState('');
  const [pid, setPid] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [types, setTypes] = useState([]);
  const [det, setDet] = useState([]);
  const [mob, setMob] = useState('');
  const [adding, setAdding] = useState(false);
  const [newType, setNewType] = useState('');
  const [sg, setSg] = useState([]);
  const [si, setSi] = useState(-1);
  const [biz, setBiz] = useState(null); // {id, slug}
  const [logo, setLogo] = useState('');
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const qrRef = useRef(null);
  const timer = useRef(null);
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(''), 2400); };

  function onSearch(v) {
    setQ(v); setSi(-1);
    clearTimeout(timer.current);
    if (v.trim().length < 2 || !googleOn) { setSg([]); return; }
    timer.current = setTimeout(async () => {
      try { const r = await (await fetch('/api/places/search?q=' + encodeURIComponent(v))).json(); setSg(r.items || []); } catch (e) { setSg([]); }
    }, 300);
  }
  async function pick(p) {
    setSg([]); setQ(p.name);
    try {
      const d = await (await fetch('/api/places/details?id=' + encodeURIComponent(p.id))).json();
      if (d.error) { say('Could not load details from Google'); return; }
      setName(d.name || p.name); setPid(d.id); setPin(d.id); setAddress(d.address || p.addr || '');
      setDet(d.categories || []); setTypes((d.categories || []).slice(0, 1));
      if (d.phone && d.phone.length === 10) setMob(d.phone);
      say('Business details filled');
    } catch (e) { say('Could not load details from Google'); }
  }
  function onKey(e) {
    if (!sg.length) return;
    if (e.key === 'ArrowDown') { setSi(Math.min(si + 1, sg.length - 1)); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { setSi(Math.max(si - 1, 0)); e.preventDefault(); }
    else if (e.key === 'Enter' && si > -1) { pick(sg[si]); e.preventDefault(); }
    else if (e.key === 'Escape') setSg([]);
  }
  const okId = (v) => /^[A-Za-z0-9_-]{20,200}$/.test(v);
  const useId = () => { const p = pin.trim(); if (!okId(p)) return say('That does not look like a Google Place ID (it usually starts with ChIJ)'); setPid(p); say('Place ID linked'); };
  const togType = (t) => setTypes((a) => a.includes(t) ? a.filter((x) => x !== t) : a.length < 3 ? [...a, t] : (say('You can add up to 3 types'), a));
  const addType = () => {
    const v = newType.trim(); if (!v) return;
    if (types.length >= 3) return say('You can add up to 3 types');
    if (types.some((t) => t.toLowerCase() === v.toLowerCase())) return say('Type already added');
    setTypes([...types, v]); setNewType(''); setAdding(false);
  };

  async function next() {
    if (step === 1) {
      if (!name.trim()) return say('Enter the business name');
      let pidNow = pid;
      if (!pidNow && pin.trim()) { if (!okId(pin.trim())) return say('That does not look like a Google Place ID (it usually starts with ChIJ)'); pidNow = pin.trim(); setPid(pidNow); }
      if (!mode && !pidNow) return say(googleOn ? 'Search your business on Google, or paste the Google Place ID' : 'Paste the Google Place ID and tap Use ID');
      if (!types.length) return say('Add at least one business type');
      if (mob.replace(/\D/g, '').length < 10) return say('Enter a 10-digit mobile number');
      setStep(2); window.scrollTo(0, 0);
      const r = await saveBusiness({ id: biz?.id, name, mobile: mob, types, mode: mode || 'review', pid: pidNow, address });
      if (r.error) { say(r.error); setStep(1); return; }
      setBiz({ id: r.id, slug: r.slug }); setStep(3);
    } else if (step === 3) { setStep(4); window.scrollTo(0, 0); }
  }

  function pickLogo(e) {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!/^image\/(png|jpe?g|svg\+xml)$/.test(f.type)) return say('Use a PNG, JPG or SVG file');
    if (f.size > 2 * 1024 * 1024) return say('This logo is larger than 2MB. Please choose a file up to 2MB.');
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = async () => {
      const w0 = im.width || 240, h0 = im.height || 240, s = Math.min(1, 240 / Math.max(w0, h0));
      const c = document.createElement('canvas'); c.width = Math.round(w0 * s); c.height = Math.round(h0 * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      const type = f.type === 'image/png' || f.type === 'image/svg+xml' ? 'image/png' : 'image/jpeg';
      const blob = await new Promise((r) => c.toBlob(r, type, 0.9));
      const fd = new FormData(); fd.append('id', biz.id); fd.append('file', new File([blob], 'logo', { type }));
      setBusy(true); const r = await uploadLogo(fd); setBusy(false);
      r.error ? say(r.error) : setLogo(r.url);
    };
    im.onerror = () => say('Could not read this image');
    im.src = url;
  }
  async function delLogo() { await removeLogo(biz.id); setLogo(''); }

  const L = biz ? links(baseUrl, { ...biz, mode: mode || 'review' }) : null;
  const msg = biz ? shareMsg(baseUrl, { ...biz, mode: mode || 'review' }, demoTemplate, name) : '';
  useEffect(() => {
    if (step === 4 && qrRef.current && L) { try { qrDots(qrRef.current.getContext('2d'), L.qr, 0, 0, 360); } catch (e) {} }
  }, [step]); // eslint-disable-line
  const copy = (t, m) => navigator.clipboard?.writeText(t).then(() => say(m), () => say(t));
  const finish = () => { router.push('/?tab=trial'); router.refresh(); };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <button className="btn ghost" onClick={() => router.push('/')}>Back to dashboard</button>
      <h2 style={{ textAlign: 'center', margin: '10px 0 0', fontSize: 30 }}>Register your business</h2>
      <p style={{ textAlign: 'center', color: 'var(--mu)', margin: '4px 0 20px' }}>Set up your review collection in minutes</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 20 }}>
        {STEPS.map((n, i) => { const k = i + 1, dn = k < step; return (
          <div key={n} style={{ display: 'contents' }}>
            <div className="stp"><span className={dn ? 'done' : k === step ? 'on' : ''}>{dn ? '✓' : k}</span><small>{n}</small></div>
            {k < 4 && <div className={'sln' + (dn ? ' done' : '')} />}
          </div>); })}
      </div>
      <div className="panel">
        {step === 1 && (<>
          {[['card', 'Digital card only', 'For businesses without a Google Business Profile. Creates only the digital card, no AI review page.'], ['catalog', 'Catalog only', 'For businesses that only need the catalog menu. No AI review page, no digital card.']].map(([k, t, d]) => (
            <button key={k} type="button" className={'opt' + (mode === k ? ' on' : '')} role="radio" aria-checked={mode === k} onClick={() => setMode(mode === k ? '' : k)}><i /><span><b>{t}</b><small>{d}</small></span></button>
          ))}
          <p className="wh" style={{ margin: '-4px 0 0' }}>Nothing selected creates the Google review link with the AI review page.</p>
          <label className="wl" htmlFor="wQ">Link Google business{mode ? ' (optional)' : ''}</label>
          <div style={{ position: 'relative' }}>
            <input id="wQ" className="field" autoComplete="off" placeholder={googleOn ? 'Search your business on Google...' : 'Google search is not set up yet'} disabled={!googleOn} value={q} onChange={(e) => onSearch(e.target.value)} onKeyDown={onKey} />
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <input className="field" placeholder="Paste Google Place ID" aria-label="Google Place ID" value={pin} onChange={(e) => { setPin(e.target.value); if (pid) setPid(''); }} onKeyDown={(e) => e.key === 'Enter' && useId()} />
              <button className="btn ghost" onClick={useId}>Use ID</button>
            </div>
            {sg.length > 0 && <div className="sg" role="listbox">{sg.map((p, i) => (
              <button key={p.id} type="button" role="option" className={'sgi' + (i === si ? ' on' : '')} onClick={() => pick(p)}><b>{p.name}</b><small>{p.addr}</small></button>
            ))}</div>}
          </div>
          <p className="wh">{pid && <b style={{ color: 'var(--ok)' }}>Connected to Google Business. </b>}{googleOn ? 'Do not have a Google Business? Skip this and enter your details below.' : 'Google search turns on once the Google Maps key is added. Until then, paste the Place ID.'}</p>
          <label className="wl" htmlFor="wN">Business name</label>
          <input id="wN" className="field" value={name} onChange={(e) => setName(e.target.value)} />
          <p className="wh">You can shorten or edit the name if it is too long.</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}><b>Business types (up to 3)</b><span style={{ color: 'var(--mu)' }}>{types.length}/3</span></div>
          {det.length > 0 && <div className="detbox"><small style={{ color: 'var(--pri)', fontWeight: 600 }}>Detected categories</small><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
            {det.map((t) => { const on = types.includes(t); return <button key={t} type="button" className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={() => togType(t)}>{on ? '✓ ' : ''}{t}</button>; })}</div></div>}
          <div style={{ marginTop: 10 }}>{adding
            ? <div style={{ display: 'flex', gap: 8 }}><input className="field" autoFocus placeholder="e.g. Salon" aria-label="Custom business type" value={newType} onChange={(e) => setNewType(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addType()} /><button className="btn" onClick={addType}>Add</button><button className="btn ghost" onClick={() => setAdding(false)}>Cancel</button></div>
            : <button className="btn ghost" disabled={types.length >= 3} onClick={() => setAdding(true)}>+ Add custom type</button>}</div>
          <p className="wh">Do not see your category? Add a custom business type.</p>
          {types.length > 0 && <><p className="wh" style={{ marginTop: 10 }}>Selected types:</p><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
            {types.map((t) => <span key={t} className="tag" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', padding: '4px 10px', color: 'var(--pri)' }}>{t}<button aria-label={'Remove ' + t} onClick={() => setTypes(types.filter((x) => x !== t))} style={{ border: 0, background: 'none', color: 'var(--mu)', padding: 0, cursor: 'pointer' }}>✕</button></span>)}</div></>}
          <label className="wl" htmlFor="wM">Mobile number</label>
          <input id="wM" className="field" inputMode="tel" placeholder="Enter your mobile number" value={mob} onChange={(e) => setMob(e.target.value)} />
          <p className="wh">Contact number for this business</p>
          <button className="btn" style={{ width: '100%', marginTop: 18, padding: 12 }} onClick={next}>Continue</button>
        </>)}
        {step === 2 && <div style={{ textAlign: 'center', padding: '30px 0' }}><div className="spin" /><p style={{ color: 'var(--mu)', margin: 0 }}>Saving business details...</p></div>}
        {step === 3 && (<>
          <h3 style={{ textAlign: 'center', margin: '0 0 6px', fontSize: 20 }}>Upload business logo</h3>
          <p style={{ textAlign: 'center', color: 'var(--mu)', margin: '0 0 16px' }}>Add a logo for <b style={{ color: 'var(--tx)' }}>{name}</b>. It will appear on your review stickers.</p>
          <input ref={fileRef} type="file" hidden accept="image/png,image/jpeg,image/svg+xml" onChange={pickLogo} />
          {logo ? (<>
            <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto', border: '1px solid var(--line)', borderRadius: 12, background: 'var(--soft)', display: 'grid', placeItems: 'center' }}>
              <img src={logo} alt="Business logo" style={{ maxWidth: 100, maxHeight: 100, objectFit: 'contain', background: '#fff', borderRadius: 6 }} />
              <button className="rm" aria-label="Remove logo" onClick={delLogo}>✕</button></div>
            <div style={{ textAlign: 'center', marginTop: 12 }}><button className="btn ghost" onClick={() => fileRef.current.click()}>Change logo</button></div>
          </>) : (<>
            <button type="button" className="drop" disabled={busy} onClick={() => fileRef.current.click()}><span style={{ fontSize: 28 }}>🖼</span><span>{busy ? 'Uploading…' : 'Click to upload'}</span></button>
            <p className="wh" style={{ textAlign: 'center' }}>PNG, JPG or SVG • Max 2MB</p></>)}
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}><button className="btn ghost" style={{ flex: 1 }} onClick={() => setStep(1)}>Back</button><button className="btn" style={{ flex: 2 }} disabled={busy} onClick={next}>{logo ? 'Continue' : 'Skip for now'}</button></div>
        </>)}
        {step === 4 && L && (<>
          <div style={{ textAlign: 'center' }}><span className="tag" style={{ color: 'var(--ok)', background: 'rgba(18,128,92,.12)', borderColor: 'transparent', padding: '5px 14px' }}>✓ 3-day free trial started!</span></div>
          <p style={{ textAlign: 'center', border: '1px solid var(--line)', background: 'rgba(18,128,92,.08)', borderRadius: 12, padding: 12, margin: '14px 0', color: 'var(--mu)' }}>Your trial expires in <b style={{ color: 'var(--ok)' }}>3 days</b>. Upgrade anytime to unlock more features!</p>
          <p style={{ textAlign: 'center', fontWeight: 600, margin: '0 0 10px' }}>Share these links with customers</p>
          <div style={{ border: '1px solid var(--line)', background: 'var(--bg)', borderRadius: 12, padding: 12 }}>
            <b style={{ fontSize: 12 }}>Share message (copy and send to customers)</b>
            <pre className="shm">{msg}</pre>
            <div className="acts2"><button className="btn ghost" onClick={() => copy(msg, 'Message copied')}>Copy message</button><button className="btn ghost" onClick={() => downloadSticker({ name, slug: biz.slug, link: L.qr, baseUrl, logo }).then(() => say('Sticker downloaded'))}>Download sticker</button></div>
            <div style={{ textAlign: 'right', marginTop: 8 }}><a className="btn ghost" style={{ display: 'inline-block' }} href={'https://wa.me/91' + mob.replace(/\D/g, '').slice(-10) + '?text=' + encodeURIComponent(msg)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a></div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 16, border: '1px solid var(--line)', borderRadius: 14, padding: 16 }}>
            <h3 style={{ margin: 0, fontSize: 20 }}>{name}</h3>
            <p style={{ color: 'var(--mu)', margin: '2px 0 12px' }}>Scan to leave a review</p>
            <div style={{ background: 'var(--bg)', borderRadius: 14, padding: 16 }}><canvas ref={qrRef} width={360} height={360} style={{ width: 180, height: 180, background: '#fff', borderRadius: 6 }} aria-label="QR code for the review page" /></div>
            <div className="url" style={{ marginTop: 12 }}><span>{L.qr}</span><button className="btn ghost" aria-label="Copy link" onClick={() => copy(L.qr, 'Link copied')} style={{ padding: '4px 10px' }}>Copy</button></div>
            <a className="btn ghost" style={{ display: 'block', marginTop: 10 }} href={L.qr} target="_blank" rel="noopener noreferrer">Open review page</a>
          </div>
          <button className="btn" style={{ width: '100%', marginTop: 16, padding: 12 }} onClick={finish}>Go to dashboard</button>
        </>)}
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
