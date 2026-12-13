import { redirect } from 'next/navigation';
import { getBaseUrl } from '../../../lib/base-url';
import { getMe, can } from '../../../lib/auth';
import Nav from '../../nav';
import Wizard from '../../../components/Wizard';

export default async function NewBusiness() {
  const { me } = await getMe();
  if (!can(me, 'create')) redirect('/');
  return (
    <>
      <Nav me={me} active="dash" />
      <main><Wizard baseUrl={getBaseUrl()} googleOn={!!process.env.GOOGLE_MAPS_API_KEY} demoTemplate={me.wa_demo ?? undefined} /></main>
    </>
  );
}
