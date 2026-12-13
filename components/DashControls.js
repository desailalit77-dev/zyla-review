'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { setStage, assignOwner } from '../app/misc-actions';

export function Filters({ employees, plans, types, showEmp }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get('q') || '');
  const timer = useRef(null);
  const put = (k, v) => { const p = new URLSearchParams(sp.toString()); v ? p.set(k, v) : p.delete(k); router.replace('/?' + p.toString()); };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="flt">
      <input className="field" placeholder="Search by name, mobile or type" aria-label="Search" value={q} onChange={(e) => { setQ(e.target.value); clearTimeout(timer.current); const v = e.target.value; timer.current = setTimeout(() => put('q', v.trim()), 350); }} />
      {showEmp && <select className="field" aria-label="Employee" value={sp.get('emp') || ''} onChange={(e) => put('emp', e.target.value)}><option value="">All employees</option>{employees.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>}
      <select className="field" aria-label="Plan" value={sp.get('pl') || ''} onChange={(e) => put('pl', e.target.value)}><option value="">All plans</option>{plans.map((p) => <option key={p}>{p}</option>)}</select>
      <select className="field" aria-label="Billing" value={sp.get('bl') || ''} onChange={(e) => put('bl', e.target.value)}><option value="">All billing</option><option value="1">Paid</option><option value="0">Free trial</option></select>
      <select className="field" aria-label="Business type" value={sp.get('ty') || ''} onChange={(e) => put('ty', e.target.value)}><option value="">All types</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
    </div>
  );
}

export function StageSelect({ id, value, stages, disabled }) {
  const [v, setV] = useState(value);
  const [msg, setMsg] = useState('');
  const [, start] = useTransition();
  return (
    <div className="dlv"><span>Standee</span>
      <select aria-label="Delivery stage" disabled={disabled} value={v} onChange={(e) => { const n = +e.target.value; const old = v; setV(n); start(async () => { const r = await setStage(id, n); if (r?.error) { setV(old); setMsg(r.error); } else setMsg('Saved'); setTimeout(() => setMsg(''), 1800); }); }}>
        {stages.map((s, k) => <option key={s} value={k}>{s}</option>)}
      </select>{msg && <small className="mu">{msg}</small>}
    </div>
  );
}

export function AssignSelect({ id, value, employees }) {
  const [v, setV] = useState(value);
  const [msg, setMsg] = useState('');
  const [, start] = useTransition();
  return (
    <div className="own">Assigned to <select aria-label="Assign to" value={v} onChange={(e) => { const n = e.target.value, old = v; setV(n); start(async () => { const r = await assignOwner(id, n); if (r?.error) { setV(old); setMsg(r.error); } else setMsg('Reassigned'); setTimeout(() => setMsg(''), 1800); }); }}>
      {employees.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
    </select>{msg && <small className="mu"> {msg}</small>}</div>
  );
}
