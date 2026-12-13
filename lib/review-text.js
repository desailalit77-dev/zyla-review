const SVC = [[/electronic|appliance|mobile/, ['Home appliances', 'Air conditioners', 'Refrigerators', 'Washing machines', 'Televisions', 'Mobile accessories']], [/jewel/, ['Gold jewellery', 'Silver jewellery', 'Diamond jewellery', 'Custom designs', 'Repairs']], [/cloth|fabric|garment/, ['Fabrics', 'Suits', 'Sarees', 'Tailoring']], [/sweet|dairy|bakery|snack|mithai/, ['Sweets', 'Snacks', 'Bakery items', 'Fresh dairy', 'Gift boxes']], [/hospital|clinic|dental|health/, ['Consultation', 'Treatment', 'Staff behaviour', 'Cleanliness', 'Appointment']], [/restaurant|food|cafe/, ['Food quality', 'Service', 'Ambience', 'Value for money']], [/salon|spa|beauty/, ['Haircut', 'Facial', 'Spa', 'Bridal makeup']], [/optic|eye/, ['Eye test', 'Frames', 'Lenses']], [/civil|infrastructure|engineering|construction/, ['Planning', 'Construction', 'Quality of work', 'On-time delivery']]];

export function pubServices(b) {
  const out = [], seen = {};
  const add = (s) => { s = String(s).trim(); if (s && !seen[s.toLowerCase()]) { seen[s.toLowerCase()] = 1; out.push(s); } };
  if (b.kw?.length) { b.kw.forEach(add); return out; }
  const key = (b.category || '').toLowerCase();
  SVC.forEach((r) => { if (r[0].test(key)) r[1].forEach(add); });
  (b.category || '').split(',').forEach(add);
  if (out.length < 4) ['Service', 'Quality', 'Staff behaviour', 'Pricing', 'Cleanliness'].forEach(add);
  return out;
}

export const TPL = {
  en: { p: [['I visited {n} and looked at their {s}. I had a good experience and would recommend them.', 'I visited {n}. I had a good experience and would recommend them.'], ['I went to {n} for {s}. Overall a good experience and I would recommend them.', 'I went to {n}. Overall a good experience and I would recommend them.'], ['{n} was a good choice for {s}. I am happy with my visit.', 'I am happy with my visit to {n}.']], m: [['I visited {n} for {s}. The experience was average, with some good points and some things to improve.', 'I visited {n}. The experience was average, with some good points and some things to improve.']], l: [['I visited {n} for {s}. My experience was not good and I think they can improve.', 'I visited {n}. My experience was not good and I think they can improve.']] },
  hi: { p: [['मैं {n} गया था और वहाँ {s} देखे। मेरा अनुभव अच्छा रहा और मैं इन्हें सुझाऊँगा।', 'मैं {n} गया था। मेरा अनुभव अच्छा रहा और मैं इन्हें सुझाऊँगा।'], ['{n} में {s} के लिए गया था। कुल मिलाकर अनुभव अच्छा रहा।', '{n} में गया था। कुल मिलाकर अनुभव अच्छा रहा।']], m: [['मैं {n} गया था ({s} के लिए)। अनुभव औसत रहा, कुछ बातें अच्छी थीं और कुछ सुधार हो सकता है।', 'मैं {n} गया था। अनुभव औसत रहा, कुछ सुधार हो सकता है।']], l: [['मैं {n} गया था ({s} के लिए)। मेरा अनुभव अच्छा नहीं रहा और सुधार की ज़रूरत है।', 'मैं {n} गया था। मेरा अनुभव अच्छा नहीं रहा और सुधार की ज़रूरत है।']] },
  gu: { p: [['હું {n} ગયો હતો અને ત્યાં {s} જોયા. મારો અનુભવ સારો રહ્યો અને હું તેમને ભલામણ કરીશ.', 'હું {n} ગયો હતો. મારો અનુભવ સારો રહ્યો અને હું તેમને ભલામણ કરીશ.'], ['{n} માં {s} માટે ગયો હતો. એકંદરે અનુભવ સારો રહ્યો.', '{n} માં ગયો હતો. એકંદરે અનુભવ સારો રહ્યો.']], m: [['હું {n} ગયો હતો ({s} માટે). અનુભવ સરેરાશ રહ્યો, થોડી વસ્તુઓ સુધારી શકાય.', 'હું {n} ગયો હતો. અનુભવ સરેરાશ રહ્યો, થોડી વસ્તુઓ સુધારી શકાય.']], l: [['હું {n} ગયો હતો ({s} માટે). મારો અનુભવ સારો રહ્યો નહીં અને સુધારાની જરૂર છે.', 'હું {n} ગયો હતો. મારો અનુભવ સારો રહ્યો નહીં અને સુધારાની જરૂર છે.']] },
};
export const EX = { en: ['I would be happy to visit again.', 'This is my honest opinion based on my own visit.'], hi: ['मैं दोबारा आना चाहूँगा।', 'यह मेरी अपनी यात्रा पर आधारित मेरी ईमानदार राय है।'], gu: ['હું ફરીથી આવવા ઈચ્છીશ.', 'આ મારી પોતાની મુલાકાત પર આધારિત મારો પ્રામાણિક અભિપ્રાય છે.'] };
const JOIN = { en: ' and ', hi: ' और ', gu: ' અને ' };

export function genReview(b, { stars, lang, sel, all, v }) {
  const rs = b.rs || {}, st = rs.stars === 'off' ? 5 : stars, band = st >= 4 ? 'p' : st === 3 ? 'm' : 'l';
  const list = TPL[lang][band], t = list[v % list.length];
  const names = sel.map((k) => (lang === 'en' ? all[k].toLowerCase() : all[k]));
  const s = !names.length ? '' : names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + JOIN[lang] + names[names.length - 1];
  const txt = (s ? t[0] : t[1]).split('{n}').join(b.name).split('{s}').join(s);
  const ex = EX[lang], arr = band === 'p' ? ex : [ex[1]];
  const cnt = rs.detail ? 2 : rs.len === 'short' ? 0 : rs.len === 'medium' ? 1 : rs.len === 'long' ? 2 : v % 3;
  return txt + (cnt ? ' ' + arr.slice(0, cnt).join(' ') : '');
}
