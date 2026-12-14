'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateName } from '../app/misc-actions';
import { supabaseBrowser } from '../lib/supabase/client';

export default function ProfileModal({ name, email }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('p');
  const [nm, setNm] = useState(name);
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => { const f = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);
  const say = (t) => { setMsg(t); clearTimeout(say.t); say.t = setTimeout(() => setMsg(''), 2600); };
  async function saveName() { const r = await updateName(nm); if (r.error) return say(r.error); say('Name updated'); router.refresh(); }
  async function savePw() {
    if (p1.length < 10) return say('Use 10 or more characters');
    if (p1 !== p2) return say('Passwords do not match');
    const { error } = await supabaseBrowser().auth.updateUser({ password: p1 });
    if (error) return say(error.message); setP1(''); setP2(''); say('Password changed');
  }
  return (
    <>
      <button className="avatar" aria-label="Profile settings" onClick={() => { setNm(name); setTab('p'); setOpen(true); }}>{name[0]?.toUpperCase()}</button>
      {open && <div className="mw" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
        <div className="panel mbox" role="dialog" aria-label="Profile settings" style={{ maxWidth: 440 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h3 style={{ margin: 0 }}>Profile Settings</h3><button className="btn ghost sm" aria-label="Close" onClick={() => setOpen(false)}>✕</button></div>
          <div className="tabs" style={{ margin: '14px 0' }}>
            <button className={'tbtn' + (tab === 'p' ? ' on' : '')} onClick={() => setTab('p')}>Profile</button>
            <button className={'tbtn' + (tab === 's' ? ' on' : '')} onClick={() => setTab('s')}>Security</button>
          </div>
          {tab === 'p' ? <>
            <label className="el" style={{ marginTop: 0 }}>Email</label><input className="field" value={email} disabled />
            <label className="el">Full name</label><input className="field" value={nm} onChange={(e) => setNm(e.target.value)} />
            <button className="btn" style={{ width: '100%', marginTop: 16 }} onClick={saveName}>Update name</button>
          </> : <>
            <label className="el" style={{ marginTop: 0 }}>New password</label><input className="field" type="password" autoComplete="new-password" value={p1} onChange={(e) => setP1(e.target.value)} />
            <label className="el">Confirm new password</label><input className="field" type="password" autoComplete="new-password" value={p2} onChange={(e) => setP2(e.target.value)} />
            <button className="btn" style={{ width: '100%', marginTop: 16 }} onClick={savePw}>Change password</button>
          </>}
          {msg && <p style={{ margin: '12px 0 0', fontSize: 13 }} role="status">{msg}</p>}
        </div>
      </div>}
    </>
  );
}
