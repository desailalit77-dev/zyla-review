import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getMe, can, ROLE_PERMS } from '../../lib/auth';
import { supabaseAdmin } from '../../lib/supabase/admin';
import { toggleWhatsApp } from '../misc-actions';
import Nav from '../nav';

async function createEmployee(formData) {
  'use server';
  const { me } = await getMe();
  if (!can(me, 'all')) redirect('/');
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  const role = String(formData.get('role'));
  if (!name || !email || password.length < 10 || !ROLE_PERMS[role] || role === 'admin') redirect('/employees?e=1');
  const admin = supabaseAdmin();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) redirect('/employees?e=2');
  await admin.from('profiles').insert({ id: data.user.id, name, email, role });
  revalidatePath('/employees');
  redirect('/employees');
}

async function resetPassword(formData) {
  'use server';
  const { me } = await getMe();
  if (!can(me, 'all')) redirect('/');
  const id = String(formData.get('id')), password = String(formData.get('password') || '');
  if (id === me.id || password.length < 10) redirect('/employees?e=3');
  const admin = supabaseAdmin();
  const { data: u } = await admin.from('profiles').select('id').eq('id', id).maybeSingle();
  if (!u) redirect('/employees?e=3');
  const { error } = await admin.auth.admin.updateUserById(id, { password });
  redirect('/employees?' + (error ? 'e=3' : 'ok=1'));
}

async function toggle(formData) {
  'use server';
  const { me } = await getMe();
  if (!can(me, 'all')) redirect('/');
  const id = String(formData.get('id'));
  if (id === me.id) return;
  const admin = supabaseAdmin();
  const { data } = await admin.from('profiles').select('active').eq('id', id).single();
  await admin.from('profiles').update({ active: !data.active }).eq('id', id);
  revalidatePath('/employees');
}

export const dynamic = 'force-dynamic';

export default async function Employees({ searchParams: sp0 }) {
  const searchParams = (await sp0) || {};
  const { sb, me } = await getMe();
  if (!can(me, 'all')) redirect('/');
  const { data: users = [] } = await sb.from('profiles').select('*').order('created_at');
  const { data: biz = [] } = await sb.from('businesses').select('owner');
  return (
    <>
      <Nav me={me} active="emp" />
      <main>
        <form action={createEmployee} className="panel" style={{ marginBottom: 14 }}>
          <h3 style={{ margin: '0 0 10px' }}>Create employee account</h3>
          <div className="row">
            <input name="name" className="field" placeholder="Full name" aria-label="Full name" required />
            <input name="email" type="email" className="field" placeholder="Email" aria-label="Email" required />
            <input name="password" className="field" placeholder="Password (10+ characters)" aria-label="Password" minLength={10} required />
            <select name="role" className="field" aria-label="Role">
              {Object.keys(ROLE_PERMS).filter((r) => r !== 'admin').map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          {searchParams?.e === '3' ? <div className="err">Could not reset the password. Use 10 or more characters.</div> : searchParams?.e && <div className="err">Could not create the account. Check the details; the email may already exist.</div>}
          {searchParams?.ok && <div className="err" style={{ background: 'var(--okbg, #e8f7ee)', color: '#146c2e' }}>Password updated.</div>}
          <button className="btn" style={{ marginTop: 12 }}>Create account</button>
        </form>
        <div className="panel" style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Employee</th><th>Email</th><th>Role</th><th>Businesses</th><th>WhatsApp</th><th>Access</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                  <td>{biz.filter((b) => b.owner === u.id).length}</td>
                  <td>{u.role === 'admin' || u.wa_enabled ? 'On' : 'Off'}</td>
                  <td>{u.id === me.id ? 'Owner' : (
                    <div style={{ display: 'flex', gap: 6 }}><form action={toggle}><input type="hidden" name="id" value={u.id} /><button className="btn ghost sm">{u.active ? 'Turn off' : 'Turn on'}</button></form><form action={toggleWhatsApp.bind(null, u.id)}><button className="btn ghost sm">{u.wa_enabled ? 'WhatsApp off' : 'WhatsApp on'}</button></form></div>
                  )}
                  {u.id !== me.id && <form action={resetPassword} style={{ display: 'flex', gap: 6, marginTop: 6 }}><input type="hidden" name="id" value={u.id} /><input name="password" className="field" placeholder="New password (10+)" aria-label={'New password for ' + u.name} minLength={10} required style={{ width: 150 }} /><button className="btn ghost sm">Reset password</button></form>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
