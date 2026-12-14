'use server';
import crypto from 'crypto';
import { revalidatePath } from 'next/cache';
import { getMe, can } from '../lib/auth';
import { supabaseAdmin } from '../lib/supabase/admin';
import { quote, PARTNER_DISCOUNT } from '../lib/plans';

const keyId = () => process.env.RAZORPAY_KEY_ID, keySecret = () => process.env.RAZORPAY_KEY_SECRET;

// Step 1: create a Razorpay order. The amount is always computed here, never taken from the browser.
export async function createOrder(businessId, planKey) {
  const { sb, me } = await getMe();
  if (!(can(me, 'all') || can(me, 'payment') || can(me, 'edit'))) return { error: 'Not allowed' };
  if (!keyId() || !keySecret()) return { error: 'Online payment is not set up yet' };
  const q = quote(planKey, 0);
  if (!q || q.pay < 1) return { error: 'Unknown plan' };
  const { data: b } = await sb.from('businesses').select('id,name,status').eq('id', businessId).maybeSingle();
  if (!b) return { error: 'Business not found' };
  const r = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(keyId() + ':' + keySecret()).toString('base64') },
    body: JSON.stringify({ amount: q.pay * 100, currency: 'INR', receipt: ('up_' + businessId.slice(0, 8) + '_' + Date.now()).slice(0, 40), notes: { business_id: businessId, plan: planKey, by: me.id } }),
  });
  const o = await r.json();
  if (!r.ok) return { error: o?.error?.description || 'Could not start the payment' };
  return { orderId: o.id, amount: o.amount, keyId: keyId(), name: b.name, plan: q.plan.name };
}

// Step 2: the browser returns payment id + signature. Verify the signature, then (and only then) activate the plan.
export async function verifyPayment({ businessId, planKey, orderId, paymentId, signature }) {
  const { sb, me } = await getMe();
  if (!keySecret()) return { error: 'Online payment is not set up yet' };
  const expected = crypto.createHmac('sha256', keySecret()).update(orderId + '|' + paymentId).digest('hex');
  const ok = signature && expected.length === String(signature).length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(String(signature)));
  if (!ok) return { error: 'Payment could not be verified' };
  const { data: b } = await sb.from('businesses').select('id,name').eq('id', businessId).maybeSingle();
  if (!b) return { error: 'Business not found' };
  const q = quote(planKey, 0);
  if (!q) return { error: 'Unknown plan' };
  const admin = supabaseAdmin();
  const { data: dup } = await admin.from('payments').select('id').eq('gateway_ref', paymentId).maybeSingle();
  if (dup) return { ok: true };
  // Check with Razorpay that this order really was paid for the amount we expect.
  const r = await fetch('https://api.razorpay.com/v1/payments/' + encodeURIComponent(paymentId), { headers: { Authorization: 'Basic ' + Buffer.from(keyId() + ':' + keySecret()).toString('base64') } });
  let pay = await r.json();
  if (r.ok && pay.status === 'authorized' && pay.order_id === orderId && pay.amount === q.pay * 100) {
    // Manual-capture accounts: capture it now so the money is really ours before we activate anything.
    const c = await fetch('https://api.razorpay.com/v1/payments/' + encodeURIComponent(paymentId) + '/capture', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(keyId() + ':' + keySecret()).toString('base64') }, body: JSON.stringify({ amount: pay.amount, currency: 'INR' }) });
    if (c.ok) pay = await c.json();
  }
  if (!r.ok || pay.order_id !== orderId || pay.status !== 'captured' || pay.amount !== q.pay * 100 || pay.notes?.business_id !== businessId || pay.notes?.plan !== planKey) return { error: 'Payment amount did not match. Contact support with payment id ' + paymentId };
  const exp = new Date(); exp.setFullYear(exp.getFullYear() + 1);
  await admin.from('businesses').update({ status: 'active', plan_type: q.plan.name, amount: q.pay, expires_at: exp.toISOString().slice(0, 10) }).eq('id', businessId);
  await admin.from('payments').insert({ business_id: businessId, business_name: b.name, plan: q.plan.name, amount: q.pay, coupon: 'PARTNER' + PARTNER_DISCOUNT, billing: 'Yearly', status: 'Success', gateway_ref: paymentId });
  revalidatePath('/'); revalidatePath('/payments');
  return { ok: true };
}
