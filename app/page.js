import Link from 'next/link';
import { getMe, can } from '../lib/auth';
import Nav from './nav';
import Kanban from '../components/Kanban';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

const TABS = [['active', 'Active'], ['delivery', 'Delivery status'], ['trial', 'Free trial'], ['trialexp', 'Trial expired'], ['renewal', 'Renewal due'], ['paidexp', 'Paid expired'], ['inactive', 'Inactive']];
const FILTER = {
  active: (b) => b.status === 'active',
  delivery: (b) => b.delivery_stage < 2,
  trial: (b) => b.status === 'trial',
  trialexp: (b) => b.status === 'trialexp',
  renewal: (b) => b.status === 'renewal',
  paidexp: (b) => b.status === 'paidexp',
  inactive: (b) => b.status === 'inactive',
};
const STAGES = ['Standee', 'Ready for Delivery', 'Delivered'];

export default async function Dashboard({ searchParams }) {
  const { sb, me } = await getMe();
  const tab = FILTER[searchParams?.tab] ? searchParams.tab : 'active';
  const { data: all = [] } = await sb.from('businesses').select('*').order('created_at', { ascending: false });
  const list = all.filter(FILTER[tab]);
  return (
    <>
      <Nav me={me} active="dash" />
      <main>
        <div className="panel" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: 0 }}>{can(me, 'all') ? 'All businesses' : 'Your businesses'}</h2>
            <p className="mu" style={{ margin: '4px 0 0' }}>{all.length} brands</p>
          </div>
          {can(me, 'create') && <Link className="btn" href="/businesses/new">Add business</Link>}
        </div>
        <div className="tabs">
          {TABS.map(([k, l]) => <Link key={k} href={'/?tab=' + k} className={tab === k ? 'on' : ''}>{l} ({all.filter(FILTER[k]).length})</Link>)}
        </div>
        {tab === 'trial' ? (
          <Kanban items={list} canMove={can(me, 'all') || can(me, 'edit') || can(me, 'payment')} canDelete={can(me, 'all')} canPay={can(me, 'all') || can(me, 'payment')} baseUrl={process.env.NEXT_PUBLIC_BASE_URL || ''} />
        ) : (<>
        {list.length === 0 && <div className="panel mu">No businesses here yet.</div>}
        <div className="grid">
          {list.map((b) => (
            <div className="card" key={b.id}>
              <b>{b.name}</b>
              <small>{b.category}</small>
              <div>{b.mobile}</div>
              <div><span className="tag">{b.status}</span> <span className="tag">{STAGES[b.delivery_stage]}</span></div>
              <small>Expires {b.expires_at}</small>
              <div><Link className="btn ghost sm" href={'/businesses/' + b.id + '/edit'}>Edit</Link> <a className="btn ghost sm" href={'/' + b.slug} target="_blank" rel="noopener noreferrer">Open page</a></div>
            </div>
          ))}
        </div>
        </>)}
      </main>
    </>
  );
}
