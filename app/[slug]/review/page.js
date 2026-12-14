import { getPublicBiz } from '../../../lib/public-data';
import PublicReview from '../../../components/PublicReview';

// Always the review screen (no redirect to card/catalog). The QR sticker points here.
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';
const host = () => { try { return new URL(process.env.NEXT_PUBLIC_BASE_URL).host; } catch (e) { return 'review.zyladigital.in'; } };

export async function generateMetadata({ params }) { const { slug } = await params; const b = await getPublicBiz(slug); return { title: 'Review ' + b.name }; }

export default async function Page({ params }) {
  const { slug } = await params;
  const b = await getPublicBiz(slug);
  return <PublicReview b={b} host={host()} aiOn={!!process.env.ANTHROPIC_API_KEY} />;
}
