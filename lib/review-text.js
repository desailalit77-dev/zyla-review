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

// Drafts are built from interchangeable parts (opener + feeling + closer + optional line), so there are
// hundreds of combinations per rating band and language. Only the customer's own selections are used:
// no invented names, prices, dates or specific claims. Hindi/Gujarati are worded gender-neutrally.
// Opener = [with services, without services]; "{n}" = business name, "{s}" = selected services.
const PARTS = {
  en: {
    o: [
      ['I visited {n} and checked out their {s}.', 'I visited {n}.'],
      ['I went to {n} for {s}.', 'I went to {n}.'],
      ['Stopped by {n} to look at {s}.', 'Stopped by {n}.'],
      ['I chose {n} for {s}.', 'I chose {n} for my visit.'],
      ['Had a look at {s} at {n}.', 'Paid a visit to {n}.'],
      ['Visited {n} to see their {s}.', 'Visited {n}.'],
      ['My visit to {n} was for {s}.', 'My visit to {n} is what this review is about.'],
      ['I came to {n} looking for {s}.', 'I came to {n}.'],
    ],
    p: { m: ['I had a good experience.', 'Overall it was a pleasant visit.', 'I am happy with how it went.', 'It was a good experience overall.', 'I came away satisfied.', 'The visit was worth my time.', 'I liked the overall experience.'],
         c: ['I would recommend them.', 'Happy to recommend them to others.', 'I would suggest giving them a try.', 'I would visit again.', 'Worth a visit.'] },
    m: { m: ['The experience was average, with some good points and some things to improve.', 'It was an okay visit, not bad but with room to improve.', 'Some things were fine and a few could be better.', 'My experience was neither great nor bad.'],
         c: ['With a few improvements it could be better.', 'I hope they keep improving.', 'There is potential here.'] },
    l: { m: ['My experience was not good.', 'I was not satisfied with my visit.', 'The experience fell short of what I expected.', 'I did not have a good experience.'],
         c: ['I think they can improve.', 'I hope they work on this.', 'I hope the team takes this as feedback.'] },
    x: ['I would be happy to visit again.', 'This is my honest opinion based on my own visit.', 'Sharing this so it helps others decide.'],
    xn: ['This is my honest opinion based on my own visit.', 'Sharing my own experience as honestly as I can.'],
  },
  hi: {
    o: [
      ['{n} जाना हुआ और वहाँ {s} देखे।', '{n} जाना हुआ।'],
      ['{s} के लिए {n} को चुना।', '{n} को चुना।'],
      ['{n} पर {s} देखने का मौका मिला।', '{n} पर जाने का मौका मिला।'],
      ['{s} के सिलसिले में {n} आना हुआ।', '{n} में आना हुआ।'],
      ['{n} में {s} के बारे में जानने को मिला।', '{n} के बारे में अपना अनुभव साझा कर रहे हैं।'],
    ],
    p: { m: ['अनुभव अच्छा रहा।', 'कुल मिलाकर यह एक अच्छा अनुभव रहा।', 'यहाँ आकर अच्छा लगा।', 'पूरा अनुभव सुखद रहा।', 'समय सार्थक लगा।', 'संतुष्टि मिली।'],
         c: ['यह जगह सुझाने लायक है।', 'दूसरों को भी यहाँ आने की सलाह है।', 'एक बार ज़रूर आज़माएँ।', 'दोबारा आने का मन है।'] },
    m: { m: ['अनुभव औसत रहा, कुछ बातें अच्छी थीं और कुछ में सुधार हो सकता है।', 'अनुभव ठीक-ठाक रहा, सुधार की गुंजाइश है।', 'कुछ चीज़ें ठीक थीं, कुछ बेहतर हो सकती थीं।'],
         c: ['थोड़े सुधार से और बेहतर हो सकता है।', 'उम्मीद है आगे और सुधार होगा।'] },
    l: { m: ['अनुभव अच्छा नहीं रहा।', 'अनुभव उम्मीद के मुताबिक नहीं रहा।', 'संतुष्टि नहीं मिली।'],
         c: ['सुधार की ज़रूरत है।', 'उम्मीद है टीम इस पर ध्यान देगी।'] },
    x: ['दोबारा आने का मन है।', 'यह मेरी अपनी यात्रा पर आधारित ईमानदार राय है।', 'यह अनुभव इसलिए साझा किया ताकि दूसरों को फ़ैसला लेने में मदद मिले।'],
    xn: ['यह मेरी अपनी यात्रा पर आधारित ईमानदार राय है।'],
  },
  gu: {
    o: [
      ['{n} ની મુલાકાત લેવાનું થયું અને ત્યાં {s} જોયા.', '{n} ની મુલાકાત લેવાનું થયું.'],
      ['{s} માટે {n} પસંદ કર્યું.', '{n} પસંદ કર્યું.'],
      ['{n} માં {s} જોવાનો મોકો મળ્યો.', '{n} માં જવાનો મોકો મળ્યો.'],
      ['{s} ના સંદર્ભે {n} માં આવવાનું થયું.', '{n} માં આવવાનું થયું.'],
      ['{n} પર {s} વિશે જાણવા મળ્યું.', '{n} પર જવાનું થયું.'],
    ],
    p: { m: ['અનુભવ સારો રહ્યો.', 'એકંદરે અનુભવ સુખદ રહ્યો.', 'ત્યાં જઈને સારું લાગ્યું.', 'સમય સાર્થક લાગ્યો.', 'સંતોષ મળ્યો.'],
         c: ['આ જગ્યા ભલામણ કરવા જેવી છે.', 'એક વાર જરૂર અજમાવી જુઓ.', 'ફરીથી આવવાનું મન છે.'] },
    m: { m: ['અનુભવ સરેરાશ રહ્યો, થોડી વસ્તુઓ સારી હતી અને થોડી સુધારી શકાય.', 'અનુભવ ઠીક-ઠીક રહ્યો, સુધારાને અવકાશ છે.', 'કેટલીક વસ્તુઓ સારી હતી, કેટલીક વધુ સારી થઈ શકે.'],
         c: ['થોડા સુધારાથી વધુ સારું થઈ શકે.', 'આશા છે કે આગળ સુધારો થશે.'] },
    l: { m: ['અનુભવ સારો રહ્યો નહીં.', 'અનુભવ અપેક્ષા મુજબ રહ્યો નહીં.', 'સંતોષ મળ્યો નહીં.'],
         c: ['સુધારાની જરૂર છે.', 'આશા છે કે ટીમ આ પર ધ્યાન આપશે.'] },
    x: ['ફરીથી આવવાનું મન છે.', 'આ મારી પોતાની મુલાકાત પર આધારિત મારો પ્રામાણિક અભિપ્રાય છે.', 'આ અનુભવ એટલે શેર કર્યો કે બીજાને નિર્ણય લેવામાં મદદ મળે.'],
    xn: ['આ મારી પોતાની મુલાકાત પર આધારિત મારો પ્રામાણિક અભિપ્રાય છે.'],
  },
};
const JOIN = { en: ' and ', hi: ' और ', gu: ' અને ' };
const pick = (a, k) => a[((k % a.length) + a.length) % a.length];

export function genReview(b, { stars, lang, sel, all, v }) {
  const rs = b.rs || {}, st = rs.stars === 'off' ? 5 : stars, band = st >= 4 ? 'p' : st === 3 ? 'm' : 'l';
  const P = PARTS[lang] || PARTS.en, B = P[band];
  const names = sel.map((k) => (lang === 'en' ? all[k].toLowerCase() : all[k]));
  const s = !names.length ? '' : names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + JOIN[lang] + names[names.length - 1];
  const o = pick(P.o, v), op = (s ? o[0] : o[1]).split('{n}').join(b.name).split('{s}').join(s);
  const f = pick(B.m, v + Math.floor(v / P.o.length)), c = pick(B.c, v * 2 + Math.floor(v / 3) + 1);
  const xs = band === 'p' ? P.x : P.xn, x = pick(xs, v + 1);
  const cnt = rs.detail ? 2 : rs.len === 'short' ? 0 : rs.len === 'medium' ? 1 : rs.len === 'long' ? 2 : v % 3;
  return [op, f, cnt >= 1 ? c : '', cnt >= 2 ? x : ''].filter(Boolean).join(' ');
}
