import { NextResponse } from 'next/server';
import { requireUser } from '../../../../lib/places-auth';

const SKIP = new Set(['point_of_interest', 'establishment', 'premise', 'subpremise', 'store', 'food']);
const human = (t) => t.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

export async function GET(req) {
  if (!(await requireUser())) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return NextResponse.json({ error: 'not_configured' });
  const id = (new URL(req.url).searchParams.get('id') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200);
  if (!id) return NextResponse.json({ error: 'bad_id' }, { status: 400 });
  const r = await fetch('https://places.googleapis.com/v1/places/' + id, {
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'id,displayName,formattedAddress,types,primaryTypeDisplayName,nationalPhoneNumber' },
  });
  if (!r.ok) return NextResponse.json({ error: 'google_' + r.status });
  const p = await r.json();
  const cats = [];
  const primary = p.primaryTypeDisplayName?.text;
  if (primary) cats.push(primary);
  (p.types || []).filter((t) => !SKIP.has(t)).forEach((t) => { const h = human(t); if (!cats.some((c) => c.toLowerCase() === h.toLowerCase())) cats.push(h); });
  return NextResponse.json({
    id: p.id || id,
    name: p.displayName?.text || '',
    address: p.formattedAddress || '',
    phone: (p.nationalPhoneNumber || '').replace(/\D/g, '').slice(-10),
    categories: cats.slice(0, 4),
  });
}
