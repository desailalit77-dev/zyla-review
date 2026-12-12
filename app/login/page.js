'use client';
import { useState } from 'react';
import { supabaseBrowser } from '../../lib/supabase/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: email.trim().toLowerCase(), password: pw });
    if (error) { setErr('Email or password is incorrect. Ask your admin to check your account.'); setBusy(false); return; }
    window.location.href = '/';
  }

  return (
    <main style={{ maxWidth: 400, marginTop: 80 }}>
      <form className="panel" onSubmit={submit}>
        <h2 style={{ margin: '0 0 4px' }}>Zyla Review Panel</h2>
        <p className="mu" style={{ margin: '0 0 8px' }}>Sign in with the account your admin created.</p>
        <label className="l" htmlFor="em">Email</label>
        <input id="em" className="field" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label className="l" htmlFor="pw">Password</label>
        <input id="pw" className="field" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        {err && <div className="err" role="alert">{err}</div>}
        <button className="btn" style={{ width: '100%', marginTop: 16 }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </main>
  );
}
