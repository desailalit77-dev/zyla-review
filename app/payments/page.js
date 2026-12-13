import { redirect } from 'next/navigation';
import { getMe, can } from '../../lib/auth';
import Nav from '../nav';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default async function Payments() {
  const { sb, me } = await getMe();
  if (!(can(me, 'all') || can(me, 'payment'))) redirect('/');
  const { data: rows = [] } = await sb.from('payments').select('*').order('created_at', { ascending: false }).limit(300);
  const total = rows.filter((r) => r.status === 'Success').reduce((a, r) => a + r.amount, 0);
  return (
    <>
      <Nav me={me} active="pay" />
      <main>
        <h2 style={{ margin: '0 0 4px', fontSize: 24 }}>Payment History</h2>
        <p className="mu" style={{ margin: '0 0 16px' }}>View all your transactions</p>
        <div className="panel" style={{ overflowX: 'auto' }}>
          <h3 style={{ margin: '0 0 2px' }}>Latest transactions</h3>
          <p className="mu" style={{ margin: '0 0 12px' }}>Total collected ₹{total.toLocaleString('en-IN')}</p>
          <table>
            <thead><tr><th>Business</th><th>Plan</th><th>Status</th><th>Amount</th><th>Coupon</th><th>Billing</th><th>Date</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={7} className="mu">No payments yet.</td></tr>}
              {rows.map((r) => (
                <tr key={r.id}>
                  <td><b>{r.business_name}</b></td><td>{r.plan}</td>
                  <td><span className="tag" style={{ color: 'var(--ok)', background: 'rgba(18,128,92,.12)', borderColor: 'transparent' }}>{r.status}</span></td>
                  <td><b>₹{r.amount.toLocaleString('en-IN')}</b></td><td>{r.coupon || '—'}</td><td>{r.billing}</td><td>{fmt(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
