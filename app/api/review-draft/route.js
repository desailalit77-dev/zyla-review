import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../lib/supabase/admin';

// Public endpoint (customers are not logged in), so it is rate limited and only accepts a business slug plus a few small fields.
const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, max = 25;
  const a = (hits.get(ip) || []).filter((t) => now - t < win);
  a.push(now); hits.set(ip, a);
  if (hits.size > 5000) hits.clear();
  return a.length > max;
}
const LANG = { en: 'English', hi: 'Hindi (Devanagari script)', gu: 'Gujarati (Gujarati script)' };
const LEN = { short: '15 to 25 words', medium: '25 to 45 words', long: '45 to 70 words', random: '20 to 60 words' };

export async function POST(req) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: 'not_configured' });
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();
  if (limited(ip)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  let d; try { d = await req.json(); } catch (e) { return NextResponse.json({ error: 'bad' }, { status: 400 }); }
  const slug = String(d.slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
  const stars = Math.min(5, Math.max(1, parseInt(d.stars, 10) || 5));
  const lang = LANG[d.lang] ? d.lang : 'en';
  const services = (Array.isArray(d.services) ? d.services : []).map((s) => String(s).slice(0, 60)).slice(0, 8);
  const { data: b } = await supabaseAdmin().from('businesses').select('name,category,status,settings').eq('slug', slug).maybeSingle();
  if (!b || b.status === 'inactive') return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const rs = b.settings?.rs || {};
  const len = rs.detail ? '60 to 90 words' : LEN[rs.len] || LEN.random;
  const tone = stars >= 4 ? 'positive and warm' : stars === 3 ? 'balanced: some good points, some things to improve' : 'honest and polite, saying the experience was not good and what could improve';
  const prompt = [
    `Write a starting draft of a Google review that a customer can edit before posting.`,
    `Business: ${b.name} (${b.category}).`,
    `The customer chose a rating of ${stars} out of 5, so the tone must be ${tone}.`,
    services.length ? `The customer selected these keywords as relevant to their visit: ${services.join(', ')}. Build the review around them and mention every one of them naturally, keeping the keyword wording. Mention nothing else specific.` : `The customer did not pick any specific service, so keep it general.`,
    `Language: ${LANG[lang]}. Length: ${LEN[rs.len] ? LEN[rs.len] : len}.`,
    `Rules: first person, natural and simple. Do not invent any facts: no staff names, prices, dates, discounts, product details or events. Do not claim anything the customer did not choose. No hashtags, no emojis, no quotation marks, no title. Output only the review text.`,
  ].join('\n');
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5', max_tokens: 400, messages: [{ role: 'user', content: prompt }] }),
    });
    if (!r.ok) return NextResponse.json({ error: 'ai_' + r.status });
    const j = await r.json();
    const text = (j.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('').trim();
    if (!text) return NextResponse.json({ error: 'empty' });
    return NextResponse.json({ text: text.slice(0, 900) });
  } catch (e) { return NextResponse.json({ error: 'network' }); }
}
