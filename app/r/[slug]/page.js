import { notFound } from 'next/navigation';
import { supabaseAdmin } from '../../../lib/supabase/admin';

export const dynamic = 'force-dynamic';

export default async function PublicReview({ params }) {
  const { data: b } = await supabaseAdmin().from('businesses').select('name, category, logo_url, status').eq('slug', params.slug).single();
  if (!b || b.status === 'inactive') notFound();
  return (
    <main style={{ maxWidth: 420, textAlign: 'center', marginTop: 40 }}>
      <div className="panel">
        <h2 style={{ margin: '0 0 4px' }}>{b.name}</h2>
        <p className="mu">{b.category}</p>
        <p>The AI review page is built in the next step.</p>
      </div>
    </main>
  );
}
