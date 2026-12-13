import { NextResponse } from 'next/server';
import { requireUser } from '../../../../lib/places-auth';

export async function GET(req) {
  if (!(await requireUser())) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return NextResponse.json({ error: 'not_configured', items: [] });
  const q = (new URL(req.url).searchParams.get('q') || '').trim().slice(0, 120);
  if (q.length < 2) return NextResponse.json({ items: [] });
  const r = await fetch('https://places.googleapis.com/v1/places:autocomplete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key },
    body: JSON.stringify({ input: q, languageCode: 'en' }),
  });
  if (!r.ok) return NextResponse.json({ error: 'google_' + r.status, items: [] });
  const j = await r.json();
  const items = (j.suggestions || []).filter((s) => s.placePrediction).slice(0, 6).map((s) => {
    const p = s.placePrediction;
    return { id: p.placeId, name: p.structuredFormat?.mainText?.text || p.text?.text || '', addr: p.structuredFormat?.secondaryText?.text || '' };
  });
  return NextResponse.json({ items });
}
