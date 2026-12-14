export const PLAN_TYPES = ['AI Review Only', 'Digital Card Only', 'Catalog Only', 'Digital Business Card + AI Review', 'All Access'];
export const RS_DEF = { stars: 'on', len: 'random', cl: '', sl: '', group: 0, all: 0, nolang: 0, detail: 0, bg: '', langs: ['en', 'hinglish', 'gujlish'] };
export const LANG_OPTS = [['en', 'English', 'Standard English'], ['hinglish', 'Hinglish', 'Hindi + English mix'], ['gujlish', 'Gujlish', 'Gujarati + English mix'], ['marathi', 'Marathi', 'Marathi + English mix']];
export const PF = [['hrs', 'Opening hours', 'text', 'Mon - Sun: 10:00 AM - 10:00 PM'], ['wa', 'WhatsApp number (appointments and orders)', 'tel', '10-digit number'], ['email', 'Email', 'email', 'name@example.com'], ['web', 'Website', 'text', 'www.example.com'], ['ig', 'Instagram link', 'text', 'instagram.com/yourpage'], ['fb', 'Facebook link', 'text', 'facebook.com/yourpage'], ['yt', 'YouTube link', 'text', 'youtube.com/@yourchannel'], ['ch', 'WhatsApp channel link', 'text', 'whatsapp.com/channel/...'], ['upi', 'UPI ID (for Pay now)', 'text', 'name@bank']];
export const RESERVED = ['login', 'logout', 'employees', 'businesses', 'api', 'auth', 'r', 'c', 'catalog', 'noaccess', 'payments', 'whatsapp', 'expired', 'terms', 'privacy', 'refund', 'admin', 'dashboard', '_next', 'favicon.ico'];

export function tabsFor(canAll, canEdit, canPay, canDelivery) {
  const ed = canAll || canEdit, t = [];
  if (ed) t.push(['details', 'Business details'], ['google', 'Google Business'], ['kw', 'Keywords'], ['review', 'Review settings']);
  if (canAll || canPay) t.push(['plan', 'Plan and payment']);
  if (ed || canDelivery) t.push(['notes', 'Notes and delivery']);
  if (ed) t.push(['card', 'Card and catalog']);
  return t;
}
