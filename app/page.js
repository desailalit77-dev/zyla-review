import Link from 'next/link';
import { getBaseUrl } from '../lib/base-url';
import { Suspense } from 'react';
import { effStatus } from '../lib/expiry';
import { getMe, can } from '../lib/auth';
import Nav from './nav';
import Kanban from '../components/Kanban';
import { Filters, StageSelect, AssignSelect } from '../components/DashControls';
import { PLAN_TYPES } from '../lib/edit-config';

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
const PAID = ['active', 'renewal', 'paidexp'];
const STATUS_LABEL = { trial: 'Free trial', active: 'Active', trialexp: 'Trial expired', renewal: 'Renewal due', paidexp: 'Paid expired', inactive: 'Inactive' };

export default async function Dashboard({ searchParams }) {
  const { sb, me } = await getMe();
  const sp = (await searchParams) || {};
  const tab = FILTER[sp.tab] ? sp.tab : 'active';
  const { data: raw0 = [] } = await sb.from('businesses').select('*').order('created_at', { ascending: false });
  const raw = raw0.map((b) => ({ ...b, status: effStatus(b) })); // trial/paid expiry follows the expiry date automatically
  const admin = can(me, 'all');
  let employees = [];
  if (admin) employees = (await sb.from('profiles').select('id,name,active').eq('active', true).order('name')).data || [];
  const q = (sp.q || '').toLowerCase();
  const all = raw.filter((b) => {
    if (admin && sp.emp && b.owner !== sp.emp) return false;
    if (sp.pl && (b.plan_type || '') !== sp.pl) return false;
    if (sp.bl === '1' && !PAID.includes(b.status)) return false;
    if (sp.bl === '0' && PAID.includes(b.status)) return false;
    if (sp.ty && b.category.split(',')[0].trim() !== sp.ty) return false;
    return !q || (b.name + b.mobile + b.category).toLowerCase().includes(q);
  });
  const list = all.filter(FILTER[tab]);
  const types = [...new Set(raw.map((b) => b.category.split(',')[0].trim()))].sort();
  const month = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }).slice(0, 7);
  const addedThisMonth = raw.filter((b) => new Date(b.created_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }).slice(0, 7) === month).length;
  const keep = (k) => { const p = new URLSearchParams(); ['q', 'emp', 'pl', 'bl', 'ty'].forEach((x) => sp[x] && p.set(x, sp[x])); p.set('tab', k); return '/?' + p.toString(); };
  const canDelivery = can(me, 'delivery') || admin;
  return (
    <>
      <Nav me={me} active="dash" />
      <main>
        <div className="panel" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: 0 }}>{admin ? 'All businesses' : 'Your businesses'}</h2>
            <p className="mu" style={{ margin: '4px 0 0' }}>Manage business listings and review links</p>
            <p style={{ margin: '6px 0 0', fontSize: 13 }}><b>{raw.length} brands</b> &nbsp; <b>{addedThisMonth} added this month</b></p>
          </div>
          {can(me, 'create') && <Link className="btn" href="/businesses/new">Add business</Link>}
        </div>
        <Suspense fallback={null}><Filters employees={employees} plans={PLAN_TYPES} types={types} showEmp={admin} /></Suspense>
        <div className="tabs">
          {TABS.map(([k, l]) => <Link key={k} href={keep(k)} className={tab === k ? 'on' : ''}>{l} ({all.filter(FILTER[k]).length})</Link>)}
        </div>
        {tab === 'trial' ? (
          <Kanban items={list} canMove={admin || can(me, 'edit') || can(me, 'payment')} canDelete={admin} canPay={admin || can(me, 'payment')} baseUrl={getBaseUrl()} razorpayOn={!!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)} />
        ) : (<>
          {list.length === 0 && <div className="panel mu">No businesses here yet.</div>}
          <div className="grid">
            {list.map((b) => (
              <div className="card" key={b.id}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  {b.logo_url ? <img className="llogo" alt="" src={b.logo_url} /> : <div className="llogo" style={{ background: 'var(--pri)' }}>{b.name[0]}</div>}
                  <div style={{ minWidth: 0 }}><b className="ln">{b.name}</b><small>{b.category}</small></div>
                </div>
                <div className="mobrow"><span>{b.mobile}</span></div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}><span className="tag">{STATUS_LABEL[b.status]}</span>{b.plan_type && <span className="tag">{b.plan_type}</span>}</div>
                <small>Created {new Date(b.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })} · Expires {b.expires_at}</small>
                <StageSelect id={b.id} value={b.delivery_stage} stages={STAGES} disabled={!canDelivery} />
                {admin && <AssignSelect id={b.id} value={b.owner} employees={employees} />}
                <div><Link className="btn ghost sm" href={'/businesses/' + b.id + '/edit'}>Edit</Link> <a className="btn ghost sm" href={'/' + b.slug} target="_blank" rel="noopener noreferrer">Open page</a></div>
              </div>
            ))}
          </div>
        </>)}
      </main>
    </>
  );
}
