'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { setLead, saveNote, deleteBusiness, upgradePlan } from '../app/actions';
import { createOrder, verifyPayment } from '../app/pay-actions';
import { downloadSticker } from '../lib/sticker';
import { PLANS, PARTNER_DISCOUNT, quote } from '../lib/plans';

const COLS = [['demo', 'Demo showed', '👁'], ['call', 'Call', '📞'], ['int', 'Interested on call?', '❓'], ['not', 'Not interested', '✕']];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const inr = (n) => '₹' + n.toLocaleString('en-IN');
const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const fmt = (d) => d.getDate() + ' ' + MON[d.getMonth()];
const mob = (m) => (m.length === 10 ? m.slice(0, 5) + ' ' + m.slice(5) : m);
const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };

export default function Kanban({ items, canMove, canDelete, canPay, baseUrl, razorpayOn }) {
  const [list, setList] = useState(items);
  const [today, setToday] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [modal, setModal] = useState(null); // {type, b}
  const [toast, setToast] = useState('');
  const [, start] = useTransition();
  const router = useRouter();
  useEffect(() => setList(items), [items]);
  useEffect(() => setToday(day(new Date())), []);

  const say = (t) => { setToast(t); setTimeout(() => setToast(''), 2200); };
  const move = (id, lead) => {
    const b = list.find((x) => x.id === id);
    if (!b || b.lead === lead || !canMove) return;
    setList((l) => l.map((x) => (x.id === id ? { ...x, lead } : x)));
    start(async () => { const r = await setLead(id, lead); if (r?.error) { say(r.error); setList(items); } });
  };
  const next = (b) => {
    if (b.lead === 'int') return setModal({ type: 'up', b });
    move(b.id, b.lead === 'demo' ? 'call' : b.lead === 'call' ? 'int' : 'demo');
  };
  const copy = (t, m) => navigator.clipboard?.writeText(t).then(() => say(m), () => say(t));

  if (!today) return <div className="panel mu">Loading…</div>;
  const names = ['Today', 'Yesterday', null, 'Earlier'];
  const secs = [0, 1, 2, 3].map((n) => {
    const d = new Date(today); d.setDate(d.getDate() - Math.min(n, 2));
    const its = list.filter((b) => { const df = Math.round((today - day(new Date(b.created_at))) / 864e5); return n === 3 ? df >= 3 : df === n; });
    return { n, label: names[n] || d.toLocaleDateString('en-US', { weekday: 'long' }), date: n === 3 ? '' : fmt(d) + ' ' + d.getFullYear(), its };
  }).filter((s) => s.n < 3 || s.its.length);

  return (
    <div>
      <div className="kh">LEAD TRACKING — LAST 3 DAYS</div>
      {secs.map((s) => (
        <div className="ks" key={s.n}>
          <div className="ksh"><b>{s.label}</b>{s.date && <span className="mu">{s.date}</span>}<span className="pill">{s.its.length} lead{s.its.length === 1 ? '' : 's'}</span></div>
          <div className="kb">
            {COLS.map(([k, label, ic]) => {
              const its = s.its.filter((b) => b.lead === k);
              return (
                <div key={k} className={'kc kc-' + k} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); move(dragId, k); setDragId(null); }}>
                  <div className="kch"><span>{ic} {label}</span><span className="kn">{its.length}</span></div>
                  {its.length === 0 && <div className="kdrop">Drop here</div>}
                  {its.map((b) => (
                    <div key={b.id} className="lc" draggable={canMove} onDragStart={() => setDragId(b.id)}>
                      <div className="ltop">
                        {b.logo_url ? <img className="llogo" alt="" src={b.logo_url} /> : <div className="llogo" style={{ background: `hsl(${hue(b.name)} 55% 45%)` }}>{b.name[0]}</div>}
                        <div style={{ minWidth: 0, flex: 1 }}><b className="ln">{b.name}</b>{b.address && <small className="la">{b.address}</small>}</div>
                      </div>
                      <div className="mobrow"><span>{mob(b.mobile)}</span><button aria-label="Copy mobile number" onClick={() => copy(b.mobile, 'Number copied')}>Copy</button></div>
                      <div className="lmeta"><span className="mu">{fmt(new Date(b.created_at))}</span><span className="tag">{b.category.split(',')[0]}</span></div>
                      <div className="lf">
                        <button className="btn ghost sm" onClick={() => copy(baseUrl + '/' + b.slug, 'Review link copied')}>Copy URL</button>
                        <button className="btn ghost sm" aria-label="Edit business" onClick={() => router.push('/businesses/' + b.id + '/edit')}>✎</button>
                        <Menu b={b} baseUrl={baseUrl} canMove={canMove} canPay={canPay} canDelete={canDelete} onNote={() => setModal({ type: 'note', b })} onUp={() => setModal({ type: 'up', b })} onNot={() => move(b.id, 'not')} onDel={() => setModal({ type: 'del', b })} />
                        {canMove && <button className="btn sm" style={{ marginLeft: 'auto' }} onClick={() => next(b)}>{b.lead === 'int' ? 'Upgrade ›' : b.lead === 'not' ? 'Reopen' : 'Next ›'}</button>}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {modal?.type === 'note' && <NoteModal b={modal.b} onClose={() => setModal(null)} onSaved={(t) => { setList((l) => l.map((x) => (x.id === modal.b.id ? { ...x, note: t } : x))); setModal(null); say('Note saved'); }} />}
      {modal?.type === 'del' && <DeleteModal b={modal.b} onClose={() => setModal(null)} onDone={() => { setList((l) => l.filter((x) => x.id !== modal.b.id)); setModal(null); say('Business deleted'); }} />}
      {modal?.type === 'up' && <UpgradeModal b={modal.b} canPay={canPay} razorpayOn={razorpayOn} onClose={() => setModal(null)} onDone={() => { setList((l) => l.filter((x) => x.id !== modal.b.id)); setModal(null); say('Plan upgraded. Business is now Active'); }} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

function Menu({ b, baseUrl, canMove, canPay, canDelete, onNote, onUp, onNot, onDel }) {
  const sticker = () => { const main = b.mode === 'catalog' ? baseUrl + '/catalog/' + b.slug : b.mode === 'card' ? baseUrl + '/' + b.slug + '/card' : baseUrl + '/' + b.slug; downloadSticker({ name: b.name, slug: b.slug, link: main, baseUrl, logo: b.logo_url }); };
  const [open, setOpen] = useState(false);
  const it = (fn, label, red) => <button style={red ? { color: '#e5484d' } : null} onClick={() => { setOpen(false); fn(); }}>{label}</button>;
  return (
    <div style={{ position: 'relative' }}>
      <button className="btn ghost sm" aria-label="More options" aria-expanded={open} onClick={() => setOpen(!open)}>⋮</button>
      {open && <div className="ddm up">
        {it(sticker, 'Download sticker')}
        {canMove && it(onNote, 'Note')}
        {canMove && it(onUp, 'Upgrade plan')}
        {canMove && b.lead !== 'not' && it(onNot, 'Move to Not interested')}
        {canDelete && it(onDel, 'Delete', true)}
      </div>}
    </div>
  );
}

function Shell({ children, onClose }) {
  useEffect(() => { const f = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [onClose]);
  return <div className="mw" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className="panel mbox">{children}</div></div>;
}

function NoteModal({ b, onClose, onSaved }) {
  const [t, setT] = useState(b.note || '');
  const [err, setErr] = useState('');
  const [p, start] = useTransition();
  return (
    <Shell onClose={onClose}>
      <h3 style={{ margin: '0 0 8px' }}>Note for {b.name}</h3>
      <textarea className="field" rows={5} value={t} onChange={(e) => setT(e.target.value)} aria-label="Note" />
      {err && <div className="err">{err}</div>}
      <div className="mact"><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn" disabled={p} onClick={() => start(async () => { const r = await saveNote(b.id, t); r?.error ? setErr(r.error) : onSaved(t); })}>Save note</button></div>
    </Shell>
  );
}

function DeleteModal({ b, onClose, onDone }) {
  const [err, setErr] = useState('');
  const [p, start] = useTransition();
  return (
    <Shell onClose={onClose}>
      <h3 style={{ margin: '0 0 6px' }}>Delete business?</h3>
      <p className="mu">{b.name} and its review link will be removed. This cannot be undone.</p>
      {err && <div className="err">{err}</div>}
      <div className="mact"><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn" style={{ background: '#e5484d' }} disabled={p} onClick={() => start(async () => { const r = await deleteBusiness(b.id); r?.error ? setErr(r.error) : onDone(); })}>Delete</button></div>
    </Shell>
  );
}

function UpgradeModal({ b, canPay, razorpayOn, onClose, onDone }) {
  const [key, setKey] = useState(PLANS[0].key);
  const [step, setStep] = useState(1);
  const [err, setErr] = useState('');
  const [p, start] = useTransition();
  const q = quote(key, 0);
  return (
    <Shell onClose={onClose}>
      {step === 1 ? (<>
        <h3 style={{ margin: '0 0 4px' }}>Upgrade Plan for {b.name.toUpperCase()}</h3>
        <p className="mu" style={{ margin: '0 0 14px' }}>Current plan: <b>Free Trial</b>. Select a higher plan to unlock more features.</p>
        <div className="upg">
          {PLANS.map((x) => (
            <button key={x.key} className={'upc' + (x.key === key ? ' on' : '')} onClick={() => setKey(x.key)}>
              {x.popular && <span className="mp">Most Popular</span>}{x.key === key && <span className="ck">✓</span>}
              <b>{x.name}</b><span className="pr">{inr(x.price)}<small>/yr</small></span><small>{x.desc}</small>
            </button>
          ))}
        </div>
        <div className="sum"><b>Payment Summary</b>
          <div><span>{q.plan.name} Plan (yearly)</span><span>{inr(q.plan.price)}</span></div>
          <div><span>Upgrade difference</span><span>{inr(q.diff)}</span></div>
          <div style={{ color: '#12805c' }}><span>Partner discount ({PARTNER_DISCOUNT}%)</span><span>−{inr(q.discount)}</span></div>
          <div className="tot"><span>Amount to Pay</span><span>{inr(q.pay)}</span></div>
        </div>
        <div className="mact"><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn" onClick={() => setStep(2)}>Upgrade to {q.plan.name} - {inr(q.pay)}</button></div>
      </>) : (<>
        <h3 style={{ margin: '0 0 4px' }}>Complete payment</h3>
        <p className="mu" style={{ margin: '0 0 12px' }}>{b.name} → {q.plan.name} (1 year)</p>
        <div className="sum"><div className="tot"><span>Amount to Pay</span><span>{inr(q.pay)}</span></div></div>
        {razorpayOn
          ? <p className="note">You will pay securely on Razorpay (UPI, cards, netbanking, wallets). The plan switches on after the payment is verified.</p>
          : <p className="note">Online payment is not set up yet. Once you receive the money (UPI, cash or bank), Super Admin or Accounts can record it here to activate the plan.</p>}
        {err && <div className="err">{err}</div>}
        <div className="mact"><button className="btn ghost" onClick={() => setStep(1)}>Back</button>
          {razorpayOn && <button className="btn" disabled={p} onClick={() => start(async () => { setErr(''); const o = await createOrder(b.id, key); if (o.error) return setErr(o.error); const ok = await openRazorpay(o, b, async (res) => { const v = await verifyPayment({ businessId: b.id, planKey: key, orderId: res.razorpay_order_id, paymentId: res.razorpay_payment_id, signature: res.razorpay_signature }); v.error ? setErr(v.error) : onDone(); }, () => {}); if (!ok) setErr('Could not load the payment window. Check your internet connection.'); })}>Pay {inr(q.pay)} online</button>}
          {canPay && <button className={razorpayOn ? 'btn ghost' : 'btn'} disabled={p} onClick={() => start(async () => { const r = await upgradePlan(b.id, key); r?.error ? setErr(r.error) : onDone(); })}>Record payment received</button>}
        </div>
      </>)}
    </Shell>
  );
}

function openRazorpay(o, b, onSuccess, onDismiss) {
  return new Promise((resolve) => {
    const go = () => {
      const rz = new window.Razorpay({ key: o.keyId, order_id: o.orderId, amount: o.amount, currency: 'INR', name: 'Zyla Review', description: o.plan + ' (1 year)', prefill: { contact: '91' + b.mobile }, notes: { business: b.name }, handler: onSuccess, modal: { ondismiss: onDismiss } });
      rz.open(); resolve(true);
    };
    if (window.Razorpay) return go();
    const sc = document.createElement('script'); sc.src = 'https://checkout.razorpay.com/v1/checkout.js'; sc.onload = go; sc.onerror = () => resolve(false); document.body.appendChild(sc);
  });
}
