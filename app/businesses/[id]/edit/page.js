import { notFound } from 'next/navigation';
import { getBaseUrl } from '../../../../lib/base-url';
import { getMe, can } from '../../../../lib/auth';
import { tabsFor, RS_DEF } from '../../../../lib/edit-config';
import Nav from '../../../nav';
import EditForm from '../../../../components/EditForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export default async function EditPage({ params: p0, searchParams: sp0 }) {
  const params = await p0, searchParams = (await sp0) || {};
  const { sb, me } = await getMe();
  if (!/^[0-9a-f-]{36}$/.test(params.id)) notFound();
  const { data: b } = await sb.from('businesses').select('*').eq('id', params.id).maybeSingle();
  if (!b) notFound();
  const tabs = tabsFor(can(me, 'all'), can(me, 'edit'), can(me, 'payment'), can(me, 'delivery'));
  if (!tabs.length) notFound();
  const s = b.settings || {}, p = b.profile || {};
  const initial = {
    id: b.id, name: b.name, hl: p.hl || '', address: b.address || p.addr || '', mobile: b.mobile, slug: b.slug, mode: b.mode, logo_url: b.logo_url || '',
    types: (b.category || '').split(',').map((x) => x.trim()).filter(Boolean),
    pid: b.place_id || '', gn: s.gn || (b.place_id ? b.name : ''), ga: s.ga || '',
    kw: s.kw || [], rs: { ...RS_DEF, ...(s.rs || {}), langs: (s.rs?.langs || RS_DEF.langs).slice() },
    plan_type: b.plan_type || 'AI Review Only', expires_at: b.expires_at || '', amount: b.amount || '', amount_note: b.amount_note || '',
    note: b.note || '', awb: b.awb || '',
    prof: { hrs: p.hrs || '', wa: p.wa || '', email: p.email || '', web: p.web || '', ig: p.ig || '', fb: p.fb || '', yt: p.yt || '', ch: p.ch || '', upi: p.upi || '', cat: p.cat || '', color: p.color || '' },
  };
  return (
    <>
      <Nav me={me} active="dash" />
      <main><EditForm key={JSON.stringify(initial)} initial={initial} tabs={tabs} startTab={searchParams?.tab} baseUrl={getBaseUrl()} googleOn={!!process.env.GOOGLE_MAPS_API_KEY} canCreate={can(me, 'create') || can(me, 'edit')} /></main>
    </>
  );
}
