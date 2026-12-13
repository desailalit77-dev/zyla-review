import { getMe } from '../../lib/auth';
import Nav from '../nav';
import WaForm from '../../components/WaForm';
import { DEMO_DEF } from '../../lib/templates';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function Whatsapp() {
  const { me } = await getMe();
  const on = me.role === 'admin' || !!me.wa_enabled;
  return (
    <>
      <Nav me={me} active="wa" />
      <main>
        <h2 style={{ margin: '0 0 4px', fontSize: 24 }}>WhatsApp Setting</h2>
        <p className="mu" style={{ margin: '0 0 16px' }}>Connect your WhatsApp so demos go from your own number.</p>
        <WaForm on={on} initial={{ num: me.wa_number || '', demo: me.wa_demo ?? DEMO_DEF, up: me.wa_up || '' }} />
      </main>
    </>
  );
}
