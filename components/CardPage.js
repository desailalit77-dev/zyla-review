'use client';
import { useState } from 'react';
import { dg, waLink, normUrl } from '../lib/public-data-client';

const S = { width: 62, height: 62 };
const Ico = {
  contact: <svg viewBox="0 0 64 64" {...S} fill="none" stroke="#0e8fd6" strokeWidth="4" strokeLinecap="round"><circle cx="26" cy="22" r="10" /><path d="M8 54c0-11 8-18 18-18s18 7 18 18" /><path d="M50 18v14M43 25h14" /></svg>,
  review: <svg viewBox="0 0 64 64" {...S}><path d="M8 24l6-14h36l6 14v4a8 8 0 01-14 5 8 8 0 01-12 0 8 8 0 01-12 0 8 8 0 01-14-5z" fill="#4c6ef5" /><rect x="12" y="34" width="40" height="22" rx="3" fill="#3b5bdb" /><path d="M32 38l3.2 6.5 7.1 1-5.2 5 1.3 7.1L32 54.200 25.600 57.600l1.300-7.100-5.200-5 7.100-1z" fill="#fff" transform="translate(0 -4) scale(1 .9) translate(0 4)" /></svg>,
  pay: <svg viewBox="0 0 64 64" {...S}><rect x="6" y="14" width="52" height="38" rx="8" fill="#16a34a" /><rect x="6" y="22" width="52" height="8" fill="#15803d" /><text x="32" y="48" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" fontFamily="system-ui">₹</text></svg>,
  ig: <svg viewBox="0 0 64 64" {...S}><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#fdb92d" /><stop offset=".5" stopColor="#e1306c" /><stop offset="1" stopColor="#833ab4" /></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#ig)" /><rect x="18" y="18" width="28" height="28" rx="8" fill="none" stroke="#fff" strokeWidth="3.500" /><circle cx="32" cy="32" r="6.500" fill="none" stroke="#fff" strokeWidth="3.500" /><circle cx="40" cy="24" r="2" fill="#fff" /></svg>,
  fb: <svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="32" r="30" fill="#1877f2" /><path d="M35 54V36h6l1-7h-7v-4c0-2 1-3.500 3.500-3.500H42v-6a40 40 0 00-5-.3c-5.500 0-9 3.300-9 9.300V29h-6v7h6v18z" fill="#fff" /></svg>,
  yt: <svg viewBox="0 0 64 64" {...S}><rect x="4" y="14" width="56" height="38" rx="12" fill="#e11d1d" /><path d="M26 24v18l16-9z" fill="#fff" /></svg>,
  wa: <svg viewBox="0 0 64 64" {...S}><rect x="4" y="4" width="56" height="56" rx="14" fill="#22c55e" /><path d="M32 14a18 18 0 00-15.500 27L14 50l9.300-2.400A18 18 0 1032 14z" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinejoin="round" /><path d="M26 25c-1 1-1.500 3 0 5.500 2 3.500 5 5.500 8 6.500 1.800.600 3-.3 3.500-1.500l-3-2-1.500 1c-2-1-3.500-2.500-4.500-4.500l1-1.500-2-3.500z" fill="#fff" /></svg>,
  book: <svg viewBox="0 0 64 64" {...S} fill="none" stroke="#2878b9" strokeWidth="4" strokeLinejoin="round"><path d="M32 16c-6-4-14-5-24-4v36c10-1 18 0 24 4 6-4 14-5 24-4V12c-10-1-18 0-24 4zM32 16v36" /></svg>,
  cal: <svg viewBox="0 0 64 64" {...S} fill="none" stroke="#2878b9" strokeWidth="4" strokeLinecap="round"><rect x="8" y="14" width="48" height="42" rx="6" /><path d="M8 28h48M20 8v12M44 8v12" /></svg>,
};
const F = { width: 50, height: 50 };
const FIco = {
  call: <svg viewBox="0 0 64 64" {...F}><circle cx="32" cy="32" r="30" fill="#22a94f" /><path d="M24 18l5 10-4 3c2 5 6 9 11 11l3-4 10 5-1 5c-1 3-4 4-7 4-14-2-24-12-26-26 0-3 1-6 4-7z" fill="#fff" transform="scale(.9) translate(3 3)" /></svg>,
  wa: <svg viewBox="0 0 64 64" {...F}><circle cx="32" cy="32" r="30" fill="#22c55e" /><path d="M32 14a18 18 0 00-15.500 27L14 50l9.300-2.400A18 18 0 1032 14z" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinejoin="round" /><path d="M26 25c-1 1-1.500 3 0 5.500 2 3.500 5 5.500 8 6.500 1.800.600 3-.3 3.500-1.500l-3-2-1.500 1c-2-1-3.500-2.500-4.500-4.500l1-1.500-2-3.500z" fill="#fff" /></svg>,
  mail: <svg viewBox="0 0 64 64" {...F}><rect x="6" y="12" width="52" height="40" rx="6" fill="#fff" /><path d="M6 18l26 20 26-20" fill="none" stroke="#e11d1d" strokeWidth="5" strokeLinejoin="round" /><path d="M6 18v34M58 18v34" stroke="#e11d1d" strokeWidth="5" /></svg>,
  web: <svg viewBox="0 0 64 64" {...F}><circle cx="32" cy="32" r="28" fill="#fff" stroke="#1d4ed8" strokeWidth="3" /><ellipse cx="32" cy="32" rx="12" ry="28" fill="none" stroke="#1d4ed8" strokeWidth="2.500" /><path d="M4 32h56M8 20h48M8 44h48" stroke="#1d4ed8" strokeWidth="2.500" /></svg>,
};

function vcard(b, p) {
  const tel = '+91' + dg(b.mobile);
  return ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + b.name, 'ORG:' + b.name, 'TEL;TYPE=WORK,VOICE:' + tel, p.email ? 'EMAIL:' + p.email : '', p.web ? 'URL:' + normUrl(p.web) : '', p.addr ? 'ADR;TYPE=WORK:;;' + p.addr.replace(/[,;]/g, ' ') + ';;;;' : '', 'END:VCARD'].filter(Boolean).join('\r\n');
}

export default function CardPage({ b, host }) {
  const p = b.prof, theme = p.color && /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : '#2878b9';
  const [toast, setToast] = useState('');
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(''), 2200); };
  const upi = p.upi ? 'upi://pay?pa=' + encodeURIComponent(p.upi) + '&pn=' + encodeURIComponent(b.name) + '&cu=INR' : '';
  const cat = (b.category || '').split(',')[0].trim().toUpperCase();

  function saveContact() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([vcard(b, p)], { type: 'text/vcard' }));
    a.download = b.slug + '.vcf'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  // Every action is always shown. A link the business has not filled in shows a short note instead of opening.
  const Item = ({ ico, label, href, onClick }) => {
    const inner = <>{ico}<span>{label}</span></>;
    if (href) return <a className="cdi" href={href} target={href.startsWith('/') || href.startsWith('upi:') ? undefined : '_blank'} rel="noopener noreferrer">{inner}</a>;
    return <button type="button" className="cdi" onClick={onClick || (() => say('Not added yet'))}>{inner}</button>;
  };
  const foot = (ico, label, href) => href
    ? <a href={href} target={href.startsWith('tel:') || href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">{ico}{label}</a>
    : <button type="button" onClick={() => say('Not added yet')}>{ico}{label}</button>;

  return (
    <div className="cardbg">
      <div className="cdw">
        <div className="cdh" style={{ background: theme }}>
          {b.logo ? <img alt="" src={b.logo} style={{ width: 108, height: 108, borderRadius: '50%', objectFit: 'contain', background: '#fff', flex: 'none', padding: 4 }} />
            : <div style={{ width: 108, height: 108, borderRadius: '50%', background: 'rgba(255,255,255,.25)', display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 700, flex: 'none' }}>{b.name[0]}</div>}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 24, lineHeight: 1.15, wordBreak: 'break-word' }}>{b.name}</div>
            <div style={{ fontSize: 12, letterSpacing: '.04em', opacity: 0.85, marginTop: 6 }}>{cat}</div>
            {b.hl && <div style={{ fontSize: 14, opacity: 0.95, marginTop: 6 }}>{b.hl}</div>}
            {p.addr && <div style={{ fontSize: 13, marginTop: 8, display: 'flex', gap: 6 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" style={{ flex: 'none', marginTop: 2 }}><path d="M12 21s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z" /><circle cx="12" cy="9" r="2.500" /></svg><span>{p.addr}</span></div>}
          </div>
        </div>
        <div className="cdb">
          <p style={{ textAlign: 'center', color: '#444', fontSize: 17, lineHeight: 1.5, margin: '10px 0 16px' }}>Thanks for visiting {b.name}! Connect with us, share your experience, and stay updated.</p>
          <div style={{ background: '#fde8ef', color: '#b0124f', borderRadius: 999, textAlign: 'center', padding: '10px 6px', fontSize: 15 }}>🕓 {p.hrs}</div>
          <div className="cdg">
            <Item ico={Ico.contact} label="Save Contact" onClick={saveContact} />
            <Item ico={Ico.review} label="Review Us" href={'/' + b.slug + '?view=review'} />
            <Item ico={Ico.pay} label="Pay Now" href={upi} />
            <Item ico={Ico.ig} label="Instagram" href={normUrl(p.ig)} />
            <Item ico={Ico.fb} label="Facebook" href={normUrl(p.fb)} />
            <Item ico={Ico.yt} label="YouTube" href={normUrl(p.yt)} />
            <Item ico={Ico.wa} label="WhatsApp Channel" href={normUrl(p.ch)} />
            <Item ico={Ico.book} label="Our Menu / Catalog" href={'/catalog/' + b.slug} />
            <Item ico={Ico.cal} label="Book Appointment" href={waLink(p.wa, 'Hi, I would like to book an appointment.')} />
          </div>
          <div style={{ height: 80 }} />
        </div>
        <div className="cdf" style={{ background: theme }}>
          <div className="cdfi">
            {foot(FIco.call, 'Call', 'tel:+91' + dg(b.mobile))}
            {foot(FIco.wa, 'WhatsApp', waLink(p.wa, 'Hi'))}
            {foot(FIco.mail, 'Email', p.email ? 'mailto:' + p.email : '')}
            {foot(FIco.web, 'Website', normUrl(p.web))}
          </div>
          <div style={{ fontSize: 11, opacity: 0.9, marginTop: 6 }}>Powered by {host}</div>
        </div>
        {toast && <div className="toast" role="status">{toast}</div>}
      </div>
    </div>
  );
}
