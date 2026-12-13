'use client';
import { useState } from 'react';
import { saveWa } from '../app/misc-actions';

export default function WaForm({ on, initial }) {
  const [num, setNum] = useState(initial.num);
  const [demo, setDemo] = useState(initial.demo);
  const [up, setUp] = useState(initial.up);
  const [qr, setQr] = useState(false);
  const [msg, setMsg] = useState('');
  const say = (t) => { setMsg(t); clearTimeout(say.t); say.t = setTimeout(() => setMsg(''), 2600); };
  const d = !on;
  const lb = { display: 'block', fontWeight: 600, margin: '20px 0 4px' }, hp = { margin: '0 0 8px', color: 'var(--mu)', fontSize: 12 };
  return (
    <div className="panel" style={{ maxWidth: 780 }}>
      {!on && <p style={{ color: 'var(--warn)', fontWeight: 600, marginTop: 0 }}>WhatsApp is not enabled for your account. Ask your admin to turn it on.</p>}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 220 }}><label htmlFor="waNum" className="mu">Session (your mobile number)</label><input id="waNum" className="field" inputMode="tel" placeholder="91XXXXXXXXXX" style={{ marginTop: 6 }} value={num} onChange={(e) => setNum(e.target.value)} disabled={d} /></div>
        <span style={{ color: 'var(--bad)', fontWeight: 600 }}>Not connected</span>
      </div>
      <div style={{ display: 'flex', gap: 10, margin: '14px 0 8px', flexWrap: 'wrap' }}>
        <button className="btn" disabled={d} onClick={() => num.replace(/\D/g, '').length < 10 ? say('Enter your mobile number with country code') : setQr(true)}>Get QR code</button>
        <button className="btn ghost" disabled={d} onClick={() => say('Not connected')}>Check status</button>
      </div>
      {qr && <div style={{ border: '1px dashed var(--line)', borderRadius: 12, padding: 18, marginBottom: 8, color: 'var(--mu)' }}>The QR code appears here once the WhatsApp connection service is set up. You will then scan it from WhatsApp, under Linked devices.</div>}
      <p style={hp}>When connected, demo messages for businesses you create are sent from your own WhatsApp number (only if WhatsApp is enabled for you by admin).</p>
      <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '18px 0 0' }} />
      <label htmlFor="waDemo" style={lb}>Demo message</label>
      <p style={hp}>Shown after you add a business, ready to copy and send. Use {'{business_name}'}, {'{review_link}'}, {'{card_link}'}, {'{catalog_link}'}.</p>
      <textarea id="waDemo" className="field" rows={6} style={{ resize: 'vertical' }} value={demo} onChange={(e) => setDemo(e.target.value)} disabled={d} />
      <label htmlFor="waUp" style={lb}>Upgrade welcome message</label>
      <p style={hp}>Used when one of your businesses upgrades to a paid plan. Leave empty to use the default message. Use {'{name}'}, {'{business_name}'}, {'{awb}'}, {'{tracking_link}'}.</p>
      <textarea id="waUp" className="field" rows={5} style={{ resize: 'vertical' }} value={up} onChange={(e) => setUp(e.target.value)} disabled={d} />
      <button className="btn" style={{ marginTop: 16 }} disabled={d} onClick={async () => { const r = await saveWa({ num, demo, up }); say(r.error || 'WhatsApp settings saved'); }}>Save settings</button>
      {msg && <p role="status" style={{ margin: '12px 0 0', fontSize: 13 }}>{msg}</p>}
    </div>
  );
}
