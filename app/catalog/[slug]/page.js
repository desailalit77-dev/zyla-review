import { getPublicBiz } from '../../../lib/public-data';
import CatalogPage from '../../../components/CatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';
const host = () => { try { return new URL(process.env.NEXT_PUBLIC_BASE_URL).host; } catch (e) { return 'review.zyladigital.in'; } };

export async function generateMetadata({ params }) { const { slug } = await params; const b = await getPublicBiz(slug); return { title: b.name + ' catalog' }; }

export default async function Page({ params }) {
  const { slug } = await params;
  return <CatalogPage b={await getPublicBiz(slug)} host={host()} />;
}
