'use client';
import { useEffect, useRef, useState } from 'react';
import { pubServices, genReview } from '../lib/review-text';
import { hue, normUrl } from '../lib/public-data-client';

export default function PublicReview({ b, host, aiOn }) {
  const rs = b.rs || {};
  const all = pubServices(b);
  const [stars, setStars] = useState(5);
  const [lang, setLang] = useState('en');
  const [sel, setSel] = useState([]);
  const [more, setMore] = useState(false);
  const [v, setV] = useState(0);
  useEffect(() => { setV(Math.floor(Math.random() * 1000)); }, []); // each visitor starts on a different draft
  const [edit, setEdit] = useState(false);
  const [custom, setCustom] = useState(null); // user-edited text
  const [toast, setToast] = useState('');
  const tplDraft = genReview(b, { stars, lang, sel, all, v });
  const [ai, setAi] = useState({ key: '', text: '' });
  const [loading, setLoading] = useState(false);
  const aiKey = JSON.stringify([stars, lang, sel, v]);
  const seq = useRef(0);
  useEffect(() => {
    if (!aiOn || custom !== null) return;
    const my = ++seq.current;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await fetch('/api/review-draft', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: b.slug, stars, lang, services: sel.map((k) => all[k]) }) });
        const j = await r.json();
        if (my === seq.current && j.text) setAi({ key: aiKey, text: j.text });
      } catch (e) {}
      if (my === seq.current) setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, [aiKey, aiOn, custom]); // eslint-disable-line
  const draft = aiOn && ai.key === aiKey && ai.text ? ai.text : tplDraft;
  const txt = custom ?? draft;
  const reset = () => { setCustom(null); setEdit(false); setV(Math.floor(Math.random() * 1000)); };
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(''), 2400); };
  const shown = more || rs.all ? all.length : Math.min(5, all.length);
  const bg = rs.bg && !/\.(mp4|webm)(\?|$)/i.test(rs.bg) ? normUrl(rs.bg) : '';
  const real = b.pid && !b.pid.startsWith('ChIJdemo');

  function post() {
    if (!txt.trim()) return say('Write your review first');
    navigator.clipboard?.writeText(txt).then(() => say(real ? 'Review copied. Paste it on Google' : 'Review copied'), () => say('Select the text and copy it'));
    if (real) window.open('https://search.google.com/local/writereview?placeid=' + encodeURIComponent(b.pid), '_blank', 'noopener');
  }

  return (
    <div className="pubw" style={bg ? { backgroundImage: `url("${bg.replace(/"/g, '%22')}")`, backgroundSize: 'cover' } : null}>
      <div style={{ textAlign: 'center', marginTop: 14 }}>
        {b.logo ? <img alt="" src={b.logo} style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 6, background: '#fff' }} />
          : <div style={{ width: 48, height: 48, borderRadius: '50%', margin: '0 auto', display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 700, background: `hsl(${hue(b.name)} 55% 45%)` }}>{b.name[0]}</div>}
        <h1 style={{ margin: '8px 0 2px', fontSize: 24, fontWeight: 600 }}>{b.name}</h1>
        <div style={{ fontSize: 12, color: '#6c6890' }}>{b.category}</div>
      </div>
      <div className="pcard">
        {rs.stars !== 'off' && <div style={{ textAlign: 'center' }} role="group" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className={'pst' + (n <= stars ? ' on' : '')} aria-label={n + ' star' + (n > 1 ? 's' : '')} aria-pressed={n === stars} onClick={() => { setStars(n); reset(); }}>★</button>)}
        </div>}
        {!rs.nolang && <><div className="plb">Language</div><div>
          {[['en', 'English'], ['hi', 'Hindi'], ['gu', 'Gujarati']].map(([k, l]) => <button key={k} type="button" className={'pch' + (lang === k ? ' on' : '')} onClick={() => { setLang(k); reset(); }}>{l}</button>)}
        </div></>}
        <div className="plb">{rs.sl || 'Select services to highlight'}</div>
        <div>
          {all.slice(0, shown).map((s, k) => <button key={s} type="button" className={'pch' + (sel.includes(k) ? ' on' : '')} aria-pressed={sel.includes(k)} onClick={() => { setSel(sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k]); reset(); }}>{s}</button>)}
          {all.length > 5 && !rs.all && <button type="button" className="pch" onClick={() => setMore(!more)}>{more ? 'Fewer services ▴' : 'More services ▾'}</button>}
        </div>
        <div className="plb">Your review</div>
        {edit ? <textarea className="pbox" style={{ width: '100%', border: 0, font: 'inherit' }} rows={7} aria-label="Edit your review" value={txt} onChange={(e) => setCustom(e.target.value)} autoFocus />
          : <div className="pbox" aria-busy={loading}>{txt}{loading && <span style={{ color: '#6c6890', fontSize: 11 }}>{'\n'}Writing a new draft…</span>}</div>}
        <p style={{ fontSize: 11, color: '#6c6890', margin: '6px 0 0' }}>This is a starting point. Change it so it describes your own visit before you post.</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 12 }}>{rs.stars === 'off' ? '' : stars + ' ★'}</span>
          <span>
            <button className="pgh" onClick={() => navigator.clipboard?.writeText(txt).then(() => say('Review copied'), () => say('Select the text and copy it'))}>Copy</button>
            <button className="pgh" onClick={() => setEdit(!edit)}>{edit ? 'Done' : 'Edit'}</button>
          </span>
        </div>
        <button className="pbtn ppri" onClick={post}>Copy and post to Google</button>
        <button className="pbtn psec" onClick={() => { setCustom(null); setEdit(false); setV(v + 1); }}>Regenerate</button>
      </div>
      <p style={{ textAlign: 'center', fontSize: 11, color: '#6c6890', marginTop: 18 }}>Powered by {host}</p>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
