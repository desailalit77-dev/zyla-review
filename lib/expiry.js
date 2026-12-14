// Status is derived from the expiry date, so trials and plans expire on their own (nothing to run daily).
// Manual statuses (inactive, or an already expired/renewal status) are kept as they are.
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD in India
export function effStatus(b) {
  if (!b.expires_at || !['trial', 'active', 'renewal'].includes(b.status)) return b.status;
  const days = Math.round((Date.parse(b.expires_at) - Date.parse(today())) / 86400000);
  if (days < 0) return b.status === 'trial' ? 'trialexp' : 'paidexp';
  if (b.status === 'active' && days <= 7) return 'renewal';
  return b.status;
}
export const isExpired = (b) => ['trialexp', 'paidexp'].includes(effStatus(b));
