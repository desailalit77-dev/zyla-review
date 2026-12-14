import { redirect } from 'next/navigation';
import { getPublicBiz } from '../../lib/public-data';
import PublicReview from '../../components/PublicReview';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';
const host = () => { try { return new URL(process.env.NEXT_PUBLIC_BASE_URL).host; } catch (e) { return 'review.zyladigital.in'; } };

export async function generateMetadata({ params }) { const { slug } = await params; const b = await getPublicBiz(slug); return { title: 'Review ' + b.name }; }

export default async function Page({ params, searchParams }) {
  const { slug } = await params;
  const b = await getPublicBiz(slug);
  const sp = (await searchParams) || {};
  const forceReview = sp.view === 'review'; // used by "Review Us" on the card so it never loops back
  if (!forceReview && b.mode === 'catalog') redirect('/catalog/' + b.slug);
  if (!forceReview && b.mode === 'card') redirect('/' + b.slug + '/card');
  return <PublicReview b={b} host={host()} aiOn={!!process.env.ANTHROPIC_API_KEY} />;
}
