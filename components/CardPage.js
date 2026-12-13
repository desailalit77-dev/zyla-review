import Link from 'next/link';
import { hue, dg, waLink, normUrl } from '../lib/public-data-client';

export default function CardPage({ b, host }) {
  const p = b.prof, h = hue(b.name), dark = `hsl(${h} 55% 17%)`, acc = `hsl(${h} 45% 32%)`;
  const ext = (href, ic, lb, bg) => href ? <a key={lb} className="cdi" href={href} target="_blank" rel="noopener noreferrer"><i style={{ background: bg }}>{ic}</i>{lb}</a> : null;
  const lnk = (href, ic, lb, bg) => <Link key={lb} className="cdi" href={href}><i style={{ background: bg }}>{ic}</i>{lb}</Link>;
  const upi = p.upi ? 'upi://pay?pa=' + encodeURIComponent(p.upi) + '&pn=' + encodeURIComponent(b.name) + '&cu=INR' : '';
  const foot = (href, ic, lb, tgt) => href ? <a href={href} {...(tgt ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><span style={{ fontSize: 22 }}>{ic}</span>{lb}</a> : null;
  return (
    <div className="cdw">
      <div className="cdh" style={{ background: dark }}>
        {b.logo ? <img alt="" src={b.logo} style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'contain', background: '#fff', flex: 'none' }} />
          : <div style={{ width: 60, height: 60, borderRadius: '50%', background: acc, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 700, flex: 'none' }}>{b.name[0]}</div>}
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 16, textTransform: 'uppercase', wordBreak: 'break-word' }}>{b.name}</div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>{b.category}</div>
          {p.addr && <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>📍 {p.addr}</div>}
        </div>
      </div>
      <div className="cdb">
        <p style={{ textAlign: 'center', color: '#555', fontSize: 13, margin: '6px 0 12px' }}>Thanks for visiting {b.name}! Connect with us, share your experience, and stay updated.</p>
        <div style={{ background: '#fde8ef', color: '#b0124f', borderRadius: 999, textAlign: 'center', padding: 6, fontSize: 12 }}>🕓 {p.hrs}</div>
        <div className="cdg">
          {b.mode !== 'card' || b.pid ? lnk('/r/' + b.slug, '⭐', 'Review us', '#4c6ef5') : null}
          {ext(upi, '₹', 'Pay now', '#16a34a')}
          {ext(normUrl(p.ig), '📷', 'Instagram', 'linear-gradient(45deg,#f9a825,#e1306c,#833ab4)')}
          {ext(normUrl(p.fb), 'f', 'Facebook', '#1877f2')}
          {ext(normUrl(p.yt), '▶', 'YouTube', '#e11d1d')}
          {ext(normUrl(p.ch), '💬', 'WhatsApp channel', '#22c55e')}
          {lnk('/catalog/' + b.slug, '📖', 'Our menu / catalog', acc)}
          {ext(waLink(p.wa, 'Hi, I would like to book an appointment.'), '📅', 'Book appointment', acc)}
        </div>
      </div>
      <div className="cdf" style={{ background: dark }}>
        {foot('tel:+91' + dg(b.mobile), '📞', 'Call')}
        {foot(waLink(p.wa, 'Hi'), '💬', 'WhatsApp', 1)}
        {foot(p.email ? 'mailto:' + p.email : '', '✉', 'Email')}
        {foot(normUrl(p.web), '🌐', 'Website', 1)}
      </div>
      <div style={{ background: dark, color: '#fff', textAlign: 'center', fontSize: 10, padding: '0 0 10px', opacity: 0.9 }}>Powered by {host}</div>
    </div>
  );
}
