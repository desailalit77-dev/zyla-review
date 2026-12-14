'use server';
import { revalidatePath } from 'next/cache';
import { getMe, can } from '../lib/auth';
import { supabaseAdmin } from '../lib/supabase/admin';
import { quote } from '../lib/plans';

const LEADS = ['demo', 'call', 'int', 'not'];

export async function setLead(id, lead) {
  const { sb, me } = await getMe();
  if (!LEADS.includes(lead) || !(can(me, 'all') || can(me, 'edit') || can(me, 'payment'))) return { error: 'Not allowed' };
  const { data: vis } = await sb.from('businesses').select('id').eq('id', id).maybeSingle(); // RLS: only your own (admin: all)
  if (!vis) return { error: 'Business not found' };
  const { error } = await supabaseAdmin().from('businesses').update({ lead }).eq('id', id);
  revalidatePath('/');
  return error ? { error: error.message } : { ok: true };
}

export async function saveNote(id, note) {
  const { sb, me } = await getMe();
  if (!(can(me, 'all') || can(me, 'edit'))) return { error: 'Not allowed' };
  const { data: vis } = await sb.from('businesses').select('id').eq('id', id).maybeSingle();
  if (!vis) return { error: 'Business not found' };
  const { error } = await supabaseAdmin().from('businesses').update({ note: String(note || '').slice(0, 2000) }).eq('id', id);
  revalidatePath('/');
  return error ? { error: error.message } : { ok: true };
}

export async function deleteBusiness(id) {
  const { me } = await getMe();
  if (!can(me, 'all')) return { error: 'Only the Super Admin can delete' };
  const { error } = await supabaseAdmin().from('businesses').delete().eq('id', id);
  revalidatePath('/');
  return error ? { error: error.message } : { ok: true };
}

// Manual "payment received" for Super Admin / Accounts (cash, bank, UPI outside the gateway).
// The Razorpay Checkout flow will call the same update after the payment is verified on the server.
export async function upgradePlan(id, planKey) {
  const { me } = await getMe();
  if (!(can(me, 'all') || can(me, 'payment'))) return { error: 'Only Super Admin or Accounts can record a payment' };
  const q = quote(planKey, 0);
  if (!q) return { error: 'Unknown plan' };
  const admin = supabaseAdmin();
  const { data: b } = await admin.from('businesses').select('id,name').eq('id', id).single();
  if (!b) return { error: 'Business not found' };
  const exp = new Date(); exp.setFullYear(exp.getFullYear() + 1);
  const { error } = await admin.from('businesses').update({ status: 'active', plan_type: q.plan.name, amount: q.pay, expires_at: exp.toISOString().slice(0, 10) }).eq('id', id);
  if (error) return { error: error.message };
  await admin.from('payments').insert({ business_id: id, business_name: b.name, plan: q.plan.name, amount: q.pay, coupon: 'PARTNER40', billing: 'Yearly', status: 'Success', gateway_ref: 'manual:' + me.id });
  revalidatePath('/');
  return { ok: true };
}
