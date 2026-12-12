import { redirect } from 'next/navigation';
import { getMe, can } from '../../../lib/auth';
import Nav from '../../nav';

async function create(formData) {
  'use server';
  const { sb, me } = await getMe();
  if (!can(me, 'create')) redirect('/');
  const name = String(formData.get('name') || '').trim();
  const mobile = String(formData.get('mobile') || '').replace(/\D/g, '').slice(-10);
  const category = String(formData.get('category') || '').trim() || 'Business';
  if (!name || mobile.length < 10) redirect('/businesses/new?e=1');
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'business';
  const slug = base + '-' + Math.random().toString(36).slice(2, 6);
  const { error } = await sb.from('businesses').insert({ owner: me.id, name, mobile, category, slug });
  if (error) redirect('/businesses/new?e=2');
  redirect('/?tab=trial');
}

export default async function NewBusiness({ searchParams }) {
  const { me } = await getMe();
  return (
    <>
      <Nav me={me} active="dash" />
      <main style={{ maxWidth: 560 }}>
        <form action={create} className="panel">
          <h3 style={{ margin: 0 }}>Add business</h3>
          <p className="mu">Starts a 14-day free trial. Google search, logo and sticker come in the next step.</p>
          <label className="l" htmlFor="name">Business name</label>
          <input id="name" name="name" className="field" required />
          <label className="l" htmlFor="category">Business type</label>
          <input id="category" name="category" className="field" placeholder="e.g. Jewelry store" />
          <label className="l" htmlFor="mobile">Mobile number</label>
          <input id="mobile" name="mobile" className="field" inputMode="numeric" required />
          {searchParams?.e && <div className="err">Enter a name and a 10-digit mobile number.</div>}
          <button className="btn" style={{ marginTop: 16 }}>Save</button>
        </form>
      </main>
    </>
  );
}
