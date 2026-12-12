export const PLANS = [
  { key: 'ai', name: 'AI Review Only', price: 1499, desc: 'Unlimited AI review links, QR sticker' },
  { key: 'card', name: 'Digital Business Card + AI Review', price: 1999, desc: 'Everything in AI Review plus digital card and catalog', popular: true },
];
export const PARTNER_DISCOUNT = 40; // percent

export function quote(planKey, currentPaid = 0) {
  const plan = PLANS.find((p) => p.key === planKey);
  if (!plan) return null;
  const diff = Math.max(0, plan.price - currentPaid);
  const discount = Math.round((diff * PARTNER_DISCOUNT) / 100);
  return { plan, diff, discount, pay: diff - discount };
}
