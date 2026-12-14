// Building blocks for review drafts. Drafts are assembled from: opener + aspect + feeling + closer (+ optional line).
// Aspects are specific to the kind of business (food, salon, clinic...). They are generic qualities only:
// no invented names, prices, dates, results or medical/financial claims. Hindi and Gujarati are gender-neutral.
// "{n}" = business name, "{s}" = the services the customer selected.

// Shared across all business types: [openers without services], feelings (f), closers (c), extra lines (x/xn).
export const SHARED = {
  en: {
    oN: ['I visited {n}.', 'I went to {n}.', 'Stopped by {n}.', 'I chose {n} for my visit.', 'Paid a visit to {n}.', 'I came to {n}.', 'I recently visited {n}.', 'Sharing my experience at {n}.', 'Here is my experience at {n}.'],
    f: {
      p: ['I had a good experience.', 'Overall it was a pleasant visit.', 'I am happy with how it went.', 'It was a good experience overall.', 'I came away satisfied.', 'The visit was worth my time.', 'I liked the overall experience.', 'Really glad I chose them.'],
      m: ['The experience was average, with some good points and some things to improve.', 'It was an okay visit, not bad but with room to improve.', 'Some things were fine and a few could be better.', 'My experience was neither great nor bad.', 'It was an acceptable visit overall.', 'There were good moments and a few misses.', 'I would rate it as fair.'],
      l: ['My experience was not good.', 'I was not satisfied with my visit.', 'The experience fell short of what I expected.', 'I did not have a good experience.', 'I left a little disappointed.', 'I expected better.', 'It was not the experience I was hoping for.'],
    },
    c: {
      p: ['I would recommend them.', 'Happy to recommend them to others.', 'I would suggest giving them a try.', 'I would visit again.', 'Worth a visit.', 'Good place, will come back.', 'Recommended.'],
      m: ['With a few improvements it could be better.', 'I hope they keep improving.', 'There is potential here.', 'I may visit again to see how it goes.', 'Hopefully the next visit is even better.', 'A little more care would make a difference.'],
      l: ['I think they can improve.', 'I hope they work on this.', 'I hope the team takes this as feedback.', 'I would like to see things get better.', 'I hope they take this feedback seriously.', 'There is a lot of room to improve.'],
    },
    x: ['This is my honest opinion based on my own visit.', 'Sharing this so it helps others decide.', 'Thank you to the team.'],
    xn: ['This is my honest opinion based on my own visit.', 'Sharing my own experience as honestly as I can.'],
  },
  hi: {
    oN: ['{n} जाना हुआ।', '{n} में आना हुआ।', '{n} पर जाने का मौका मिला।', '{n} को चुना।', '{n} के बारे में अपना अनुभव साझा कर रहे हैं।', '{n} में एक बार जाकर देखा।', '{n} जाकर अनुभव लिया।', '{n} के बारे में मेरी राय।'],
    f: {
      p: ['अनुभव अच्छा रहा।', 'कुल मिलाकर यह एक अच्छा अनुभव रहा।', 'यहाँ आकर अच्छा लगा।', 'पूरा अनुभव सुखद रहा।', 'समय सार्थक लगा।', 'संतुष्टि मिली।', 'उम्मीद से बेहतर लगा।', 'इन्हें चुनकर अच्छा लगा।'],
      m: ['अनुभव औसत रहा, कुछ बातें अच्छी थीं और कुछ में सुधार हो सकता है।', 'अनुभव ठीक-ठाक रहा, सुधार की गुंजाइश है।', 'कुछ चीज़ें ठीक थीं, कुछ बेहतर हो सकती थीं।', 'अनुभव न बहुत अच्छा रहा, न बुरा।', 'कुल मिलाकर काम चलाऊ अनुभव रहा।', 'कुछ बातें अच्छी रहीं और कुछ कमी भी लगी।', 'इसे औसत अनुभव कहा जा सकता है।'],
      l: ['अनुभव अच्छा नहीं रहा।', 'अनुभव उम्मीद के मुताबिक नहीं रहा।', 'संतुष्टि नहीं मिली।', 'थोड़ी निराशा हुई।', 'उम्मीदें पूरी नहीं हुईं।', 'उम्मीद इससे बेहतर की थी।', 'यह वैसा अनुभव नहीं था जिसकी उम्मीद थी।'],
    },
    c: {
      p: ['यह जगह सुझाने लायक है।', 'दूसरों को भी यहाँ आने की सलाह है।', 'एक बार ज़रूर आज़माएँ।', 'दोबारा आने का मन है।', 'जाने लायक जगह है।', 'पूरी तरह अनुशंसित।', 'अच्छी जगह है, दोबारा आना चाहेंगे।'],
      m: ['थोड़े सुधार से और बेहतर हो सकता है।', 'उम्मीद है आगे और सुधार होगा।', 'संभावना अच्छी है।', 'आगे का अनुभव देखकर फिर आने पर विचार करेंगे।', 'उम्मीद है अगली बार अनुभव और बेहतर होगा।', 'थोड़ी और देखभाल से फ़र्क़ पड़ेगा।'],
      l: ['सुधार की ज़रूरत है।', 'उम्मीद है टीम इस पर ध्यान देगी।', 'उम्मीद है आगे बेहतर होगा।', 'इसे सुझाव के रूप में लें।', 'उम्मीद है टीम इस फ़ीडबैक को गंभीरता से लेगी।', 'सुधार की काफ़ी गुंजाइश है।'],
    },
    x: ['यह मेरी अपनी यात्रा पर आधारित ईमानदार राय है।', 'यह अनुभव इसलिए साझा किया ताकि दूसरों को फ़ैसला लेने में मदद मिले।', 'टीम को धन्यवाद।'],
    xn: ['यह मेरी अपनी यात्रा पर आधारित ईमानदार राय है।', 'अपना अनुभव ईमानदारी से साझा कर रहे हैं।'],
  },
  gu: {
    oN: ['{n} ની મુલાકાત લેવાનું થયું.', '{n} માં આવવાનું થયું.', '{n} માં જવાનો મોકો મળ્યો.', '{n} પસંદ કર્યું.', '{n} વિશે મારો અનુભવ શેર કરું છું.', '{n} પર એક વાર જઈને જોયું.', '{n} નો મારો અનુભવ.', '{n} માં જઈને અનુભવ લીધો.'],
    f: {
      p: ['અનુભવ સારો રહ્યો.', 'એકંદરે અનુભવ સુખદ રહ્યો.', 'ત્યાં જઈને સારું લાગ્યું.', 'સમય સાર્થક લાગ્યો.', 'સંતોષ મળ્યો.', 'અપેક્ષા કરતાં વધુ સારું લાગ્યું.', 'તેમને પસંદ કરીને આનંદ થયો.', 'આખો અનુભવ ગમ્યો.'],
      m: ['અનુભવ સરેરાશ રહ્યો, થોડી વસ્તુઓ સારી હતી અને થોડી સુધારી શકાય.', 'અનુભવ ઠીક-ઠીક રહ્યો, સુધારાને અવકાશ છે.', 'કેટલીક વસ્તુઓ સારી હતી, કેટલીક વધુ સારી થઈ શકે.', 'અનુભવ બહુ સારો પણ નહીં અને ખરાબ પણ નહીં.', 'એકંદરે ચાલે એવો અનુભવ રહ્યો.', 'કેટલીક સારી બાબતો રહી અને થોડી ખામીઓ પણ લાગી.', 'આને સરેરાશ અનુભવ કહી શકાય.'],
      l: ['અનુભવ સારો રહ્યો નહીં.', 'અનુભવ અપેક્ષા મુજબ રહ્યો નહીં.', 'સંતોષ મળ્યો નહીં.', 'થોડી નિરાશા થઈ.', 'અપેક્ષાઓ પૂરી થઈ નહીં.', 'આના કરતાં વધુ સારી અપેક્ષા હતી.', 'જેની આશા હતી એવો અનુભવ ન રહ્યો.'],
    },
    c: {
      p: ['આ જગ્યા ભલામણ કરવા જેવી છે.', 'એક વાર જરૂર અજમાવી જુઓ.', 'ફરીથી આવવાનું મન છે.', 'બીજાને પણ અહીં આવવાની સલાહ છે.', 'મુલાકાત લેવા જેવી જગ્યા છે.', 'સારી જગ્યા છે, ફરી આવીશું.', 'ખૂબ ભલામણ.'],
      m: ['થોડા સુધારાથી વધુ સારું થઈ શકે.', 'આશા છે કે આગળ સુધારો થશે.', 'સંભાવના સારી છે.', 'આગળનો અનુભવ જોઈને ફરી આવવાનું વિચારીશું.', 'આશા છે કે આગલી વખતે અનુભવ વધુ સારો રહેશે.', 'થોડી વધુ કાળજીથી ફરક પડશે.'],
      l: ['સુધારાની જરૂર છે.', 'આશા છે કે ટીમ આ પર ધ્યાન આપશે.', 'આશા છે કે આગળ સારું થશે.', 'આને સૂચન તરીકે લેશો.', 'આશા છે કે ટીમ આ પ્રતિસાદને ગંભીરતાથી લેશે.', 'સુધારાને ઘણો અવકાશ છે.'],
    },
    x: ['આ મારી પોતાની મુલાકાત પર આધારિત મારો પ્રામાણિક અભિપ્રાય છે.', 'આ અનુભવ એટલે શેર કર્યો કે બીજાને નિર્ણય લેવામાં મદદ મળે.', 'ટીમનો આભાર.'],
    xn: ['આ મારી પોતાની મુલાકાત પર આધારિત મારો પ્રામાણિક અભિપ્રાય છે.', 'મારો અનુભવ પ્રામાણિકપણે શેર કરું છું.'],
  },
};

// Business kinds, checked in this order against the business type(s), then the business name.
export const GROUPS = [
  { id: 'health', re: /hospital|clinic|dental|dentist|health|doctor|pathology|\blab\b|pharmacy|medical|physio|ayurved|homeo|optic|\beye\b|diagnostic|wellness|nursing/i },
  { id: 'beauty', re: /salon|\bspa\b|beauty|parlou?r|makeup|barber|\bhair\b|\bnail|tattoo|mehndi|bridal|grooming/i },
  { id: 'fitness', re: /\bgym\b|fitness|yoga|zumba|crossfit|sport|swim|pilates|dance|martial|karate/i },
  { id: 'education', re: /school|coaching|classes|\bclass\b|academy|tuition|institute|education|college|training|course|universit|play ?school|nursery/i },
  { id: 'jewellery', re: /jewel|\bgold\b|silver|diamond|ornament|\bgems?\b/i },
  { id: 'food', re: /restaurant|food|cafe|café|dhaba|pizza|burger|bakery|sweet|mithai|snack|dairy|cater|juice|ice ?cream|\btea\b|kitchen|thali|biryani|farsan|namkeen/i },
  { id: 'fashion', re: /cloth|fabric|garment|saree|sari\b|textile|fashion|boutique|\bwear\b|shoe|footwear|tailor|kurti|lehenga|apparel|denim/i },
  { id: 'hospitality', re: /hotel|resort|\bstay\b|lodge|travel|\btour|homestay|guest ?house|hostel|banquet|party hall|\blawn\b|event|wedding|decor|photograph/i },
  { id: 'auto', re: /\bauto\b|garage|\bcar\b|\bbike|motor|tyre|tire|vehicle|showroom|repair|plumb|electrician|cleaning|pest|laundry|courier|logistics|packers|movers|installation|maintenance|workshop|mechanic/i },
  { id: 'pro', re: /real estate|property|builder|construction|civil|architect|interior|infrastructure|engineering|consult|legal|account|\bca\b|advocate|insurance|finance|agency|marketing|digital|software|\bloan|\btax\b|design|solutions|developer/i },
  { id: 'retail', re: /electronic|appliance|mobile|furniture|hardware|\bhome\b|gift|store|shop|mart|supermarket|kirana|retail|stationery|toys|books|grocery|computer|laptop|fridge/i },
];

// Per kind: o = openers (use the selected services), p/m/l = aspect sentences for 4-5, 3, and 1-2 star ratings.
export const KIND = {
  food: {
    en: {
      p: ['The food was tasty and fresh.', 'Everything tasted fresh and well made.', 'The quality of the food was impressive.', 'The staff was polite and served on time.', 'The place was clean and hygienic.', 'The portions and value for money were good.', 'The ambience made the meal more enjoyable.'],
      m: ['The food was decent, though a few things could be better.', 'Taste was okay, service could be a little faster.', 'Good in parts, but consistency can improve.', 'The place is fine, with some room to improve the food and service.'],
      l: ['The food did not meet my expectations.', 'The service was slower than I expected.', 'The taste and freshness could be much better.', 'Cleanliness and service need attention.'],
    },
    hi: {
      p: ['खाना स्वादिष्ट और ताज़ा था।', 'खाने की गुणवत्ता बहुत अच्छी लगी।', 'स्टाफ़ विनम्र था और समय पर सर्विस मिली।', 'जगह साफ़-सुथरी और स्वच्छ है।', 'कीमत के हिसाब से मात्रा और स्वाद अच्छा रहा।'],
      m: ['खाना ठीक था, कुछ चीज़ें बेहतर हो सकती हैं।', 'स्वाद ठीक-ठाक रहा, सर्विस थोड़ी तेज़ हो सकती है।', 'कुछ हिस्सों में अच्छा, पर एकरूपता में सुधार हो सकता है।'],
      l: ['खाना उम्मीद के मुताबिक नहीं था।', 'सर्विस उम्मीद से धीमी रही।', 'स्वाद और ताज़गी में काफ़ी सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['ખાવાનું સ્વાદિષ્ટ અને તાજું હતું.', 'ખાવાની ગુણવત્તા ખૂબ સારી લાગી.', 'સ્ટાફ નમ્ર હતો અને સમયસર સર્વિસ મળી.', 'જગ્યા સ્વચ્છ અને ચોખ્ખી છે.', 'કિંમત પ્રમાણે જથ્થો અને સ્વાદ સારો રહ્યો.'],
      m: ['ખાવાનું ઠીક હતું, થોડી વસ્તુઓ વધુ સારી થઈ શકે.', 'સ્વાદ ઠીક-ઠીક રહ્યો, સર્વિસ થોડી ઝડપી હોઈ શકે.', 'કેટલીક બાબતોમાં સારું, પણ એકસરખાપણામાં સુધારો થઈ શકે.'],
      l: ['ખાવાનું અપેક્ષા મુજબ નહોતું.', 'સર્વિસ અપેક્ષા કરતાં ધીમી રહી.', 'સ્વાદ અને તાજગીમાં ઘણા સુધારાની જરૂર છે.'],
    },
  },
  beauty: {
    en: {
      p: ['The staff was skilled and professional.', 'They listened to what I wanted and delivered.', 'The place was clean and the products felt hygienic.', 'I was happy with the final result.', 'The service was relaxing and well done.', 'The team was friendly and attentive.', 'Great attention to detail.'],
      m: ['The service was decent, though a few things could be better.', 'The result was okay, but the waiting time can improve.', 'Good in parts, with room to improve consistency.', 'Fine overall, but communication could be clearer.'],
      l: ['The result did not match what I expected.', 'I had to wait longer than expected.', 'The service quality needs improvement.', 'Hygiene and communication need attention.'],
    },
    hi: {
      p: ['स्टाफ़ कुशल और प्रोफ़ेशनल था।', 'जो चाहिए था, उसे ध्यान से सुना गया और वैसा ही किया गया।', 'जगह साफ़ और स्वच्छ लगी।', 'अंतिम परिणाम से संतुष्टि मिली।', 'टीम मिलनसार और ध्यान देने वाली थी।'],
      m: ['सर्विस ठीक थी, कुछ बातें बेहतर हो सकती हैं।', 'परिणाम ठीक रहा, पर इंतज़ार का समय कम हो सकता है।', 'कुछ हिस्सों में अच्छा, पर एकरूपता में सुधार हो सकता है।'],
      l: ['परिणाम उम्मीद के मुताबिक नहीं रहा।', 'उम्मीद से ज़्यादा इंतज़ार करना पड़ा।', 'सर्विस की गुणवत्ता में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['સ્ટાફ કુશળ અને પ્રોફેશનલ હતો.', 'જે જોઈતું હતું તે ધ્યાનથી સાંભળીને એ મુજબ કામ થયું.', 'જગ્યા સ્વચ્છ અને ચોખ્ખી લાગી.', 'અંતિમ પરિણામથી સંતોષ મળ્યો.', 'ટીમ મળતાવડી અને ધ્યાન આપનાર હતી.'],
      m: ['સર્વિસ ઠીક હતી, થોડી બાબતો સુધારી શકાય.', 'પરિણામ ઠીક રહ્યું, પણ રાહ જોવાનો સમય ઓછો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, પણ એકસરખાપણામાં સુધારો થઈ શકે.'],
      l: ['પરિણામ અપેક્ષા મુજબ રહ્યું નહીં.', 'અપેક્ષા કરતાં વધુ રાહ જોવી પડી.', 'સર્વિસની ગુણવત્તામાં સુધારાની જરૂર છે.'],
    },
  },
  health: {
    en: {
      p: ['The doctor listened patiently and explained things clearly.', 'The staff was caring and polite.', 'The clinic was clean and well maintained.', 'The appointment process was smooth.', 'I did not have to wait too long.', 'Everything was explained in a way I could understand.', 'I felt comfortable and well looked after.'],
      m: ['The visit was okay, though the waiting time can be shorter.', 'Staff was fine, but communication can improve.', 'Decent overall, with some room to improve the process.', 'The place is clean enough, but the appointment system can be better.'],
      l: ['I had to wait much longer than expected.', 'I felt my questions were not answered properly.', 'The process and communication need improvement.', 'Cleanliness and staff behaviour need attention.'],
    },
    hi: {
      p: ['डॉक्टर ने धैर्य से सुना और अच्छे से समझाया।', 'स्टाफ़ विनम्र और सहयोगी था।', 'क्लिनिक साफ़-सुथरा और व्यवस्थित है।', 'अपॉइंटमेंट की प्रक्रिया आसान रही।', 'सब कुछ ऐसे समझाया गया कि आसानी से समझ आ गया।'],
      m: ['विज़िट ठीक रही, इंतज़ार का समय कम हो सकता है।', 'स्टाफ़ ठीक था, पर संवाद बेहतर हो सकता है।', 'कुल मिलाकर ठीक, प्रक्रिया में कुछ सुधार हो सकता है।'],
      l: ['उम्मीद से बहुत ज़्यादा इंतज़ार करना पड़ा।', 'सवालों के जवाब ठीक से नहीं मिले।', 'प्रक्रिया और संवाद में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['ડૉક્ટરે ધીરજથી સાંભળ્યું અને સારી રીતે સમજાવ્યું.', 'સ્ટાફ નમ્ર અને સહયોગી હતો.', 'ક્લિનિક સ્વચ્છ અને વ્યવસ્થિત છે.', 'એપોઇન્ટમેન્ટની પ્રક્રિયા સરળ રહી.', 'બધું એવી રીતે સમજાવ્યું કે સરળતાથી સમજાઈ ગયું.'],
      m: ['મુલાકાત ઠીક રહી, રાહ જોવાનો સમય ઓછો થઈ શકે.', 'સ્ટાફ ઠીક હતો, પણ સંવાદ વધુ સારો થઈ શકે.', 'એકંદરે ઠીક, પ્રક્રિયામાં થોડો સુધારો થઈ શકે.'],
      l: ['અપેક્ષા કરતાં ઘણી વધુ રાહ જોવી પડી.', 'પ્રશ્નોના જવાબ બરાબર મળ્યા નહીં.', 'પ્રક્રિયા અને સંવાદમાં સુધારાની જરૂર છે.'],
    },
  },
  fitness: {
    en: {
      p: ['The trainers were supportive and knowledgeable.', 'The equipment and space were well maintained.', 'The place is clean and the atmosphere is motivating.', 'The staff guided me properly.', 'Timings and facilities are convenient.', 'The environment is positive and welcoming.', 'I felt motivated from the first visit.'],
      m: ['Facilities are decent, though crowding can be managed better.', 'Trainers were okay, but guidance can improve.', 'Good in parts, with room to improve maintenance.', 'Fine overall, but a few things could be better.'],
      l: ['The equipment and cleanliness need improvement.', 'I did not get enough guidance.', 'The place felt crowded and poorly managed.', 'Staff support needs improvement.'],
    },
    hi: {
      p: ['ट्रेनर सहयोगी और जानकार हैं।', 'उपकरण और जगह अच्छी तरह मेंटेन हैं।', 'जगह साफ़ है और माहौल प्रेरित करने वाला है।', 'स्टाफ़ ने सही तरीके से गाइड किया।', 'माहौल सकारात्मक और अपनापन भरा है।'],
      m: ['सुविधाएँ ठीक हैं, पर भीड़ का बेहतर प्रबंधन हो सकता है।', 'ट्रेनर ठीक थे, पर मार्गदर्शन बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, रखरखाव में सुधार हो सकता है।'],
      l: ['उपकरण और सफ़ाई में सुधार की ज़रूरत है।', 'पर्याप्त मार्गदर्शन नहीं मिला।', 'जगह भीड़ भरी और अव्यवस्थित लगी।'],
    },
    gu: {
      p: ['ટ્રેનર સહયોગી અને જાણકાર છે.', 'સાધનો અને જગ્યા સારી રીતે જાળવેલા છે.', 'જગ્યા સ્વચ્છ છે અને વાતાવરણ પ્રેરણા આપે એવું છે.', 'સ્ટાફે યોગ્ય રીતે માર્ગદર્શન આપ્યું.', 'વાતાવરણ સકારાત્મક અને આવકારદાયક છે.'],
      m: ['સુવિધાઓ ઠીક છે, પણ ભીડનું સારું સંચાલન થઈ શકે.', 'ટ્રેનર ઠીક હતા, પણ માર્ગદર્શન વધુ સારું થઈ શકે.', 'કેટલીક બાબતોમાં સારું, જાળવણીમાં સુધારો થઈ શકે.'],
      l: ['સાધનો અને સફાઈમાં સુધારાની જરૂર છે.', 'પૂરતું માર્ગદર્શન મળ્યું નહીં.', 'જગ્યા ભીડભાડવાળી અને અવ્યવસ્થિત લાગી.'],
    },
  },
  education: {
    en: {
      p: ['The teachers are supportive and knowledgeable.', 'Concepts are explained clearly.', 'The environment is disciplined and encouraging.', 'Doubts are cleared patiently.', 'The classes are well organised.', 'The faculty gives personal attention.', 'The staff responds politely to queries.'],
      m: ['The teaching is decent, though some things can improve.', 'Classes are okay, but communication can be better.', 'Good in parts, with room to improve organisation.', 'Fine overall, but facilities can be improved.'],
      l: ['Doubts were not cleared properly.', 'Communication from the institute needs improvement.', 'The classes felt disorganised.', 'Facilities and support need improvement.'],
    },
    hi: {
      p: ['शिक्षक सहयोगी और जानकार हैं।', 'विषय आसान तरीके से समझाए जाते हैं।', 'माहौल अनुशासित और प्रोत्साहित करने वाला है।', 'सवालों के जवाब विनम्रता से दिए जाते हैं।', 'क्लासें अच्छी तरह व्यवस्थित हैं।'],
      m: ['पढ़ाई ठीक है, कुछ बातों में सुधार हो सकता है।', 'क्लासें ठीक हैं, पर संवाद बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, व्यवस्था में सुधार हो सकता है।'],
      l: ['संदेह ठीक से दूर नहीं किए गए।', 'संस्था के संवाद में सुधार की ज़रूरत है।', 'क्लासें अव्यवस्थित लगीं।'],
    },
    gu: {
      p: ['શિક્ષકો સહયોગી અને જાણકાર છે.', 'વિષયો સરળ રીતે સમજાવવામાં આવે છે.', 'વાતાવરણ શિસ્તબદ્ધ અને પ્રોત્સાહક છે.', 'પ્રશ્નોના જવાબ નમ્રતાથી આપવામાં આવે છે.', 'વર્ગો સારી રીતે ગોઠવાયેલા છે.'],
      m: ['ભણતર ઠીક છે, થોડી બાબતોમાં સુધારો થઈ શકે.', 'વર્ગો ઠીક છે, પણ સંવાદ વધુ સારો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, વ્યવસ્થામાં સુધારો થઈ શકે.'],
      l: ['શંકાઓ બરાબર દૂર થઈ નહીં.', 'સંસ્થાના સંવાદમાં સુધારાની જરૂર છે.', 'વર્ગો અવ્યવસ્થિત લાગ્યા.'],
    },
  },
  jewellery: {
    en: {
      p: ['The collection was wide and the designs were beautiful.', 'The staff showed options patiently without any pressure.', 'The pricing was explained clearly.', 'The quality and finish of the pieces looked excellent.', 'The billing was transparent.', 'I felt I could trust the shop.', 'The staff helped me choose with patience.'],
      m: ['The collection is good, though the options could be wider.', 'Service was okay, but the waiting time can improve.', 'Good in parts, with room to improve explanation.', 'Fine overall, but a few things could be better.'],
      l: ['The staff did not explain things clearly.', 'I was not satisfied with the options.', 'Service needs improvement.', 'The experience did not build trust.'],
    },
    hi: {
      p: ['कलेक्शन विस्तृत है और डिज़ाइन सुंदर हैं।', 'स्टाफ़ ने बिना दबाव के धैर्य से विकल्प दिखाए।', 'कीमत की जानकारी साफ़ तरीके से समझाई गई।', 'गहनों की क्वालिटी और फ़िनिश बढ़िया लगी।', 'बिलिंग पारदर्शी रही।'],
      m: ['कलेक्शन अच्छा है, पर विकल्प और बढ़ सकते हैं।', 'सर्विस ठीक थी, इंतज़ार का समय कम हो सकता है।', 'कुल मिलाकर ठीक, कुछ बातें बेहतर हो सकती हैं।'],
      l: ['स्टाफ़ ने चीज़ें ठीक से नहीं समझाईं।', 'विकल्पों से संतुष्टि नहीं मिली।', 'सर्विस में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['કલેક્શન વિશાળ છે અને ડિઝાઇન સુંદર છે.', 'સ્ટાફે દબાણ વગર ધીરજથી વિકલ્પો બતાવ્યા.', 'કિંમતની માહિતી સ્પષ્ટ રીતે સમજાવવામાં આવી.', 'ઘરેણાંની ગુણવત્તા અને ફિનિશ સરસ લાગી.', 'બિલિંગ પારદર્શક રહ્યું.'],
      m: ['કલેક્શન સારું છે, પણ વિકલ્પો વધુ હોઈ શકે.', 'સર્વિસ ઠીક હતી, રાહ જોવાનો સમય ઓછો થઈ શકે.', 'એકંદરે ઠીક, થોડી બાબતો વધુ સારી થઈ શકે.'],
      l: ['સ્ટાફે વસ્તુઓ બરાબર સમજાવી નહીં.', 'વિકલ્પોથી સંતોષ મળ્યો નહીં.', 'સર્વિસમાં સુધારાની જરૂર છે.'],
    },
  },
  fashion: {
    en: {
      p: ['The collection is wide and trendy.', 'The quality of the fabric looked good.', 'The staff helped me find what I was looking for.', 'There were plenty of designs and sizes to pick from.', 'The store is neat and well arranged.', 'The trial and billing process was smooth.', 'Good variety to choose from.'],
      m: ['The collection is decent, though sizes and options could be wider.', 'Service was okay, but billing can be quicker.', 'Good in parts, with room to improve variety.', 'Fine overall, but a few things could be better.'],
      l: ['I could not find what I was looking for.', 'The staff support needs improvement.', 'The quality did not match my expectations.', 'Billing and service need improvement.'],
    },
    hi: {
      p: ['कलेक्शन विस्तृत और ट्रेंडी है।', 'कपड़े की गुणवत्ता अच्छी लगी।', 'स्टाफ़ ने मनचाही चीज़ ढूँढने में मदद की।', 'डिज़ाइन और साइज़ के कई विकल्प मिले।', 'दुकान साफ़-सुथरी और अच्छी तरह सजी हुई है।'],
      m: ['कलेक्शन ठीक है, पर साइज़ और विकल्प बढ़ सकते हैं।', 'सर्विस ठीक थी, बिलिंग तेज़ हो सकती है।', 'कुछ हिस्सों में अच्छा, वैरायटी में सुधार हो सकता है।'],
      l: ['जो ढूँढ रहे थे, वह नहीं मिला।', 'स्टाफ़ के सहयोग में सुधार की ज़रूरत है।', 'गुणवत्ता उम्मीद के मुताबिक नहीं थी।'],
    },
    gu: {
      p: ['કલેક્શન વિશાળ અને ટ્રેન્ડી છે.', 'કાપડની ગુણવત્તા સારી લાગી.', 'સ્ટાફે મનગમતી વસ્તુ શોધવામાં મદદ કરી.', 'ડિઝાઇન અને સાઇઝના ઘણા વિકલ્પો મળ્યા.', 'દુકાન સ્વચ્છ અને સરસ રીતે ગોઠવાયેલી છે.'],
      m: ['કલેક્શન ઠીક છે, પણ સાઇઝ અને વિકલ્પો વધુ હોઈ શકે.', 'સર્વિસ ઠીક હતી, બિલિંગ ઝડપી થઈ શકે.', 'કેટલીક બાબતોમાં સારું, વેરાયટીમાં સુધારો થઈ શકે.'],
      l: ['જે શોધતા હતા તે મળ્યું નહીં.', 'સ્ટાફના સહયોગમાં સુધારાની જરૂર છે.', 'ગુણવત્તા અપેક્ષા મુજબ નહોતી.'],
    },
  },
  retail: {
    en: {
      p: ['The product range is wide.', 'The staff explained the products clearly.', 'I was shown options to suit my needs.', 'The shop is clean and well organised.', 'Billing was quick and smooth.', 'The staff was helpful and polite.', 'Good variety to choose from.'],
      m: ['The range is decent, though a few options could be better.', 'Service was okay, but the waiting time can improve.', 'Good in parts, with room to improve explanation.', 'Fine overall, but a few things could be better.'],
      l: ['The staff did not explain things properly.', 'I did not find the options I wanted.', 'Service and billing need improvement.', 'The experience was below my expectations.'],
    },
    hi: {
      p: ['प्रोडक्ट की रेंज विस्तृत है।', 'स्टाफ़ ने प्रोडक्ट अच्छे से समझाए।', 'ज़रूरत के हिसाब से विकल्प दिखाए गए।', 'दुकान साफ़ और व्यवस्थित है।', 'बिलिंग तेज़ और आसान रही।'],
      m: ['रेंज ठीक है, कुछ विकल्प बेहतर हो सकते हैं।', 'सर्विस ठीक थी, इंतज़ार का समय कम हो सकता है।', 'कुछ हिस्सों में अच्छा, समझाने के तरीके में सुधार हो सकता है।'],
      l: ['स्टाफ़ ने चीज़ें ठीक से नहीं समझाईं।', 'मनचाहे विकल्प नहीं मिले।', 'सर्विस और बिलिंग में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['પ્રોડક્ટની રેન્જ વિશાળ છે.', 'સ્ટાફે પ્રોડક્ટ સારી રીતે સમજાવ્યા.', 'જરૂર મુજબ વિકલ્પો બતાવવામાં આવ્યા.', 'દુકાન સ્વચ્છ અને વ્યવસ્થિત છે.', 'બિલિંગ ઝડપી અને સરળ રહ્યું.'],
      m: ['રેન્જ ઠીક છે, કેટલાક વિકલ્પો વધુ સારા હોઈ શકે.', 'સર્વિસ ઠીક હતી, રાહ જોવાનો સમય ઓછો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, સમજાવવાની રીતમાં સુધારો થઈ શકે.'],
      l: ['સ્ટાફે વસ્તુઓ બરાબર સમજાવી નહીં.', 'મનપસંદ વિકલ્પો મળ્યા નહીં.', 'સર્વિસ અને બિલિંગમાં સુધારાની જરૂર છે.'],
    },
  },
  auto: {
    en: {
      p: ['The work was done properly and on time.', 'The team was professional and polite.', 'The problem was explained to me clearly.', 'The service was prompt and reliable.', 'Charges were explained before the work began.', 'The staff was knowledgeable and helpful.', 'They kept me updated on the progress.'],
      m: ['The work was okay, though the timing could be better.', 'Service was fine, but communication can improve.', 'Good in parts, with room to improve follow-up.', 'Decent overall, but a few things could be better.'],
      l: ['The work took longer than promised.', 'Communication during the service was poor.', 'The quality of work needs improvement.', 'I expected more professionalism.'],
    },
    hi: {
      p: ['काम सही तरीके से और समय पर हुआ।', 'टीम प्रोफ़ेशनल और विनम्र थी।', 'समस्या साफ़ तरीके से समझाई गई।', 'सर्विस तेज़ और भरोसेमंद रही।', 'काम शुरू होने से पहले ही चार्ज बता दिए गए।'],
      m: ['काम ठीक रहा, समय बेहतर हो सकता है।', 'सर्विस ठीक थी, संवाद बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, फ़ॉलो-अप में सुधार हो सकता है।'],
      l: ['काम वादे से ज़्यादा समय में हुआ।', 'सर्विस के दौरान संवाद कमज़ोर रहा।', 'काम की गुणवत्ता में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['કામ યોગ્ય રીતે અને સમયસર થયું.', 'ટીમ પ્રોફેશનલ અને નમ્ર હતી.', 'સમસ્યા સ્પષ્ટ રીતે સમજાવવામાં આવી.', 'સર્વિસ ઝડપી અને ભરોસાપાત્ર રહી.', 'કામ શરૂ થતાં પહેલાં જ ચાર્જ જણાવી દેવામાં આવ્યા.'],
      m: ['કામ ઠીક રહ્યું, સમય વધુ સારો હોઈ શકે.', 'સર્વિસ ઠીક હતી, સંવાદ વધુ સારો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, ફોલો-અપમાં સુધારો થઈ શકે.'],
      l: ['કામ વચન કરતાં વધુ સમયમાં થયું.', 'સર્વિસ દરમિયાન સંવાદ નબળો રહ્યો.', 'કામની ગુણવત્તામાં સુધારાની જરૂર છે.'],
    },
  },
  hospitality: {
    en: {
      p: ['The staff was courteous and helpful.', 'The place was clean and well maintained.', 'Everything was arranged smoothly.', 'The booking and check-in was easy.', 'The team was attentive to our needs.', 'The location and facilities were convenient.', 'It felt comfortable and well managed.'],
      m: ['The stay was okay, though a few things could be better.', 'Facilities were fine, but communication can improve.', 'Good in parts, with room to improve upkeep.', 'Decent overall, but a few things could be better.'],
      l: ['The facilities were not as expected.', 'Staff support needs improvement.', 'Cleanliness and arrangements need attention.', 'The experience was below my expectations.'],
    },
    hi: {
      p: ['स्टाफ़ विनम्र और मददगार था।', 'जगह साफ़ और अच्छी तरह मेंटेन है।', 'सब कुछ अच्छी तरह व्यवस्थित था।', 'बुकिंग और चेक-इन आसान रहा।', 'सुविधाएँ और लोकेशन सुविधाजनक रहे।'],
      m: ['अनुभव ठीक रहा, कुछ बातें बेहतर हो सकती हैं।', 'सुविधाएँ ठीक थीं, संवाद बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, रखरखाव में सुधार हो सकता है।'],
      l: ['सुविधाएँ उम्मीद के मुताबिक नहीं थीं।', 'स्टाफ़ के सहयोग में सुधार की ज़रूरत है।', 'सफ़ाई और व्यवस्था पर ध्यान देने की ज़रूरत है।'],
    },
    gu: {
      p: ['સ્ટાફ નમ્ર અને મદદરૂપ હતો.', 'જગ્યા સ્વચ્છ અને સારી રીતે જાળવેલી છે.', 'બધું સારી રીતે ગોઠવાયેલું હતું.', 'બુકિંગ અને ચેક-ઇન સરળ રહ્યું.', 'સુવિધાઓ અને લોકેશન અનુકૂળ રહ્યા.'],
      m: ['અનુભવ ઠીક રહ્યો, થોડી બાબતો વધુ સારી થઈ શકે.', 'સુવિધાઓ ઠીક હતી, સંવાદ વધુ સારો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, જાળવણીમાં સુધારો થઈ શકે.'],
      l: ['સુવિધાઓ અપેક્ષા મુજબ નહોતી.', 'સ્ટાફના સહયોગમાં સુધારાની જરૂર છે.', 'સફાઈ અને વ્યવસ્થા પર ધ્યાન આપવાની જરૂર છે.'],
    },
  },
  pro: {
    en: {
      p: ['The team was professional and responsive.', 'Everything was explained clearly from the start.', 'The work was delivered on time.', 'They understood my requirement well.', 'Communication was clear throughout.', 'The quality of work was impressive.', 'They were honest and transparent in their dealings.'],
      m: ['The work was okay, though communication can improve.', 'Service was fine, but timelines can be better.', 'Good in parts, with room to improve transparency.', 'Decent overall, but a few things could be better.'],
      l: ['The work took much longer than expected.', 'Communication needs improvement.', 'The quality of work was below my expectations.', 'I expected more clarity and professionalism.'],
    },
    hi: {
      p: ['टीम प्रोफ़ेशनल और जल्दी जवाब देने वाली थी।', 'शुरुआत से ही सब कुछ साफ़ तरीके से समझाया गया।', 'काम समय पर पूरा हुआ।', 'उन्होंने ज़रूरत अच्छी तरह समझी।', 'पूरे समय संवाद स्पष्ट रहा।'],
      m: ['काम ठीक रहा, संवाद बेहतर हो सकता है।', 'सर्विस ठीक थी, समय का पालन बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, पारदर्शिता में सुधार हो सकता है।'],
      l: ['काम में अपेक्षा से ज़्यादा देरी हुई।', 'संवाद में सुधार की ज़रूरत है।', 'काम की गुणवत्ता उम्मीद के मुताबिक नहीं रही।'],
    },
    gu: {
      p: ['ટીમ પ્રોફેશનલ અને ઝડપથી જવાબ આપનારી હતી.', 'શરૂઆતથી જ બધું સ્પષ્ટ રીતે સમજાવવામાં આવ્યું.', 'કામ સમયસર પૂરું થયું.', 'તેમણે જરૂરિયાત સારી રીતે સમજી.', 'સમગ્ર સમય દરમિયાન સંવાદ સ્પષ્ટ રહ્યો.'],
      m: ['કામ ઠીક રહ્યું, સંવાદ વધુ સારો થઈ શકે.', 'સર્વિસ ઠીક હતી, સમયપાલન વધુ સારું થઈ શકે.', 'કેટલીક બાબતોમાં સારું, પારદર્શિતામાં સુધારો થઈ શકે.'],
      l: ['કામમાં અપેક્ષા કરતાં વધુ વિલંબ થયો.', 'સંવાદમાં સુધારાની જરૂર છે.', 'કામની ગુણવત્તા અપેક્ષા મુજબ રહી નહીં.'],
    },
  },
  general: {
    en: {
      p: ['The staff was polite and helpful.', 'The service was prompt and professional.', 'The quality was good.', 'Everything was well organised.', 'The place was clean and well maintained.', 'Good value for money.', 'They understood what I needed.'],
      m: ['The experience was okay, though a few things could be better.', 'Service was fine, but communication can improve.', 'Good in parts, with room to improve organisation.', 'Decent overall, but a few things could be better.'],
      l: ['The service was not as expected.', 'Staff support needs improvement.', 'The quality needs improvement.', 'The experience was below my expectations.'],
    },
    hi: {
      p: ['स्टाफ़ विनम्र और मददगार था।', 'सर्विस तेज़ और प्रोफ़ेशनल रही।', 'गुणवत्ता अच्छी लगी।', 'सब कुछ अच्छी तरह व्यवस्थित था।', 'कीमत के हिसाब से अच्छा मूल्य मिला।'],
      m: ['अनुभव ठीक रहा, कुछ बातें बेहतर हो सकती हैं।', 'सर्विस ठीक थी, संवाद बेहतर हो सकता है।', 'कुछ हिस्सों में अच्छा, व्यवस्था में सुधार हो सकता है।'],
      l: ['सर्विस उम्मीद के मुताबिक नहीं रही।', 'स्टाफ़ के सहयोग में सुधार की ज़रूरत है।', 'गुणवत्ता में सुधार की ज़रूरत है।'],
    },
    gu: {
      p: ['સ્ટાફ નમ્ર અને મદદરૂપ હતો.', 'સર્વિસ ઝડપી અને પ્રોફેશનલ રહી.', 'ગુણવત્તા સારી લાગી.', 'બધું સારી રીતે ગોઠવાયેલું હતું.', 'કિંમત પ્રમાણે સારું મૂલ્ય મળ્યું.'],
      m: ['અનુભવ ઠીક રહ્યો, થોડી બાબતો વધુ સારી થઈ શકે.', 'સર્વિસ ઠીક હતી, સંવાદ વધુ સારો થઈ શકે.', 'કેટલીક બાબતોમાં સારું, વ્યવસ્થામાં સુધારો થઈ શકે.'],
      l: ['સર્વિસ અપેક્ષા મુજબ રહી નહીં.', 'સ્ટાફના સહયોગમાં સુધારાની જરૂર છે.', 'ગુણવત્તામાં સુધારાની જરૂર છે.'],
    },
  },
};

// Used when the business has its own keywords: each keyword the customer selects gets named in the draft.
// "{k}" = one to three selected keywords joined naturally. Later chunks use the "more" pool.
export const KW = {
  en: {
    p: ['I especially liked the {k}.', 'The {k} really stood out.', 'Special mention for the {k}.', 'I was happy with the {k}.', 'The {k} exceeded my expectations.', 'Loved the {k}.'],
    pm: ['I also liked the {k}.', 'Also impressed by the {k}.', 'Good experience with the {k} too.'],
    m: ['I found the {k} okay.', 'The {k} could be better.', 'I have mixed feelings about the {k}.', 'I would call the {k} average.', 'The {k} could use some work.'],
    mm: ['I found the {k} fair too.', 'The {k} could also be a bit better.', 'I found the {k} average as well.'],
    l: ['I was not happy with the {k}.', 'I think the {k} could be improved.', 'The {k} fell short of my expectations.', 'I expected more from the {k}.', 'I was disappointed with the {k}.'],
    lm: ['I was not satisfied with the {k} either.', 'The {k} also fell short.', 'I think the {k} could be improved too.'],
  },
  hi: {
    p: ['{k} के मामले में अनुभव अच्छा रहा।', '{k} के लिए विशेष सराहना।', '{k} से संतुष्टि मिली।', '{k} के मामले में उम्मीद से बेहतर अनुभव रहा।', '{k} का अनुभव सुखद रहा।', '{k} के लिए पूरे अंक।'],
    pm: ['{k} के मामले में भी अनुभव अच्छा रहा।', '{k} से भी संतुष्टि मिली।', '{k} के लिए भी सराहना।'],
    m: ['{k} के मामले में अनुभव ठीक-ठाक रहा।', '{k} में थोड़ा सुधार हो सकता है।', '{k} को लेकर मिली-जुली राय है।', '{k} के मामले में औसत अनुभव रहा।', '{k} में थोड़ी कमी लगी।'],
    mm: ['{k} के मामले में भी अनुभव औसत रहा।', '{k} में भी थोड़ा सुधार हो सकता है।', '{k} भी ठीक-ठाक रहा।'],
    l: ['{k} से संतुष्टि नहीं मिली।', '{k} में सुधार की ज़रूरत है।', '{k} के मामले में उम्मीदें पूरी नहीं हुईं।', '{k} से निराशा हुई।', '{k} से मुझे ज़्यादा उम्मीद थी।'],
    lm: ['{k} में भी सुधार की ज़रूरत है।', '{k} से भी संतुष्टि नहीं मिली।', '{k} के मामले में भी उम्मीदें पूरी नहीं हुईं।'],
  },
  gu: {
    p: ['{k} ના મામલે અનુભવ સારો રહ્યો.', '{k} માટે ખાસ સરાહના.', '{k} થી સંતોષ મળ્યો.', '{k} ના મામલે અપેક્ષા કરતાં વધુ સારો અનુભવ રહ્યો.', '{k} નો અનુભવ સુખદ રહ્યો.', '{k} માટે પૂરા ગુણ.'],
    pm: ['{k} ના મામલે પણ અનુભવ સારો રહ્યો.', '{k} થી પણ સંતોષ મળ્યો.', '{k} માટે પણ સરાહના.'],
    m: ['{k} ના મામલે અનુભવ ઠીક-ઠીક રહ્યો.', '{k} માં થોડો સુધારો થઈ શકે.', '{k} અંગે મિશ્ર અભિપ્રાય છે.', '{k} ના મામલે સરેરાશ અનુભવ રહ્યો.', '{k} માં થોડી ખામી લાગી.'],
    mm: ['{k} ના મામલે પણ અનુભવ સરેરાશ રહ્યો.', '{k} માં પણ થોડો સુધારો થઈ શકે.', '{k} પણ ઠીક-ઠીક રહ્યું.'],
    l: ['{k} થી સંતોષ મળ્યો નહીં.', '{k} માં સુધારાની જરૂર છે.', '{k} ના મામલે અપેક્ષાઓ પૂરી થઈ નહીં.', '{k} થી નિરાશા થઈ.', '{k} પાસેથી વધુ અપેક્ષા હતી.'],
    lm: ['{k} માં પણ સુધારાની જરૂર છે.', '{k} થી પણ સંતોષ મળ્યો નહીં.', '{k} ના મામલે પણ અપેક્ષાઓ પૂરી થઈ નહીં.'],
  },
};

// Universal aspects mixed with each business kind's own aspects (a draft can use two different ones),
// which is what takes the number of distinct drafts per category well past 10,000.
export const UNI = {
  en: {
    p: ['The staff was polite and helpful.', 'Communication was clear and friendly.', 'They were punctual and respected my time.', 'The team was honest and transparent.', 'Everything was well organised.', 'The pricing felt fair for what I got.', 'I felt valued as a customer.', 'The place was neat and well maintained.', 'They answered all my questions patiently.', 'The process was smooth from start to finish.', 'They paid attention to what I needed.', 'The team clearly takes pride in its work.'],
    m: ['Some parts were good and some can be improved.', 'Communication could be a little clearer.', 'The waiting time can be reduced.', 'Pricing felt about average.', 'Staff was okay, a bit more attention would help.', 'Service was fine but nothing stood out.', 'A little more care would have helped.', 'Overall organisation can be better.'],
    l: ['Communication was not clear.', 'I had to wait longer than expected.', 'The staff could have been more helpful.', 'The pricing did not feel justified.', 'The process was not smooth.', 'I did not feel listened to.', 'There was little attention to detail.', 'I expected a better level of service.'],
  },
  hi: {
    p: ['स्टाफ़ विनम्र और मददगार था।', 'संवाद स्पष्ट और अपनेपन भरा था।', 'समय का पालन किया गया और मेरे समय की क़द्र की गई।', 'टीम ईमानदार और पारदर्शी लगी।', 'सब कुछ अच्छी तरह व्यवस्थित था।', 'जो मिला, उसके हिसाब से कीमत उचित लगी।', 'एक ग्राहक के तौर पर सम्मान मिला।', 'सारे सवालों के जवाब धैर्य से दिए गए।', 'शुरुआत से अंत तक प्रक्रिया आसान रही।', 'ज़रूरत पर पूरा ध्यान दिया गया।'],
    m: ['कुछ बातें अच्छी थीं और कुछ में सुधार हो सकता है।', 'संवाद थोड़ा और स्पष्ट हो सकता है।', 'इंतज़ार का समय कम हो सकता है।', 'कीमत औसत लगी।', 'सर्विस ठीक थी, पर कुछ ख़ास नहीं।', 'थोड़ी और देखभाल से फ़र्क़ पड़ता।', 'कुल मिलाकर व्यवस्था बेहतर हो सकती है।'],
    l: ['संवाद स्पष्ट नहीं था।', 'उम्मीद से ज़्यादा इंतज़ार करना पड़ा।', 'स्टाफ़ और मददगार हो सकता था।', 'प्रक्रिया आसान नहीं रही।', 'मुझे ऐसा नहीं लगा कि मेरी बात सुनी गई।', 'छोटी बातों पर ध्यान कम रहा।', 'सेवा का स्तर उम्मीद से कम लगा।'],
  },
  gu: {
    p: ['સ્ટાફ નમ્ર અને મદદરૂપ હતો.', 'સંવાદ સ્પષ્ટ અને આત્મીય હતો.', 'સમયનું પાલન થયું અને મારા સમયની કદર થઈ.', 'ટીમ પ્રામાણિક અને પારદર્શક લાગી.', 'બધું સારી રીતે ગોઠવાયેલું હતું.', 'જે મળ્યું તેના પ્રમાણમાં કિંમત યોગ્ય લાગી.', 'ગ્રાહક તરીકે માન મળ્યું.', 'બધા પ્રશ્નોના જવાબ ધીરજથી આપવામાં આવ્યા.', 'શરૂઆતથી અંત સુધી પ્રક્રિયા સરળ રહી.', 'જરૂરિયાત પર પૂરું ધ્યાન અપાયું.'],
    m: ['કેટલીક બાબતો સારી હતી અને કેટલીકમાં સુધારો થઈ શકે.', 'સંવાદ થોડો વધુ સ્પષ્ટ થઈ શકે.', 'રાહ જોવાનો સમય ઓછો થઈ શકે.', 'કિંમત સરેરાશ લાગી.', 'સર્વિસ ઠીક હતી, પણ ખાસ કંઈ નહીં.', 'થોડી વધુ કાળજી ફાયદો કરત.', 'એકંદરે વ્યવસ્થા વધુ સારી થઈ શકે.'],
    l: ['સંવાદ સ્પષ્ટ નહોતો.', 'અપેક્ષા કરતાં વધુ રાહ જોવી પડી.', 'સ્ટાફ વધુ મદદરૂપ થઈ શક્યો હોત.', 'પ્રક્રિયા સરળ રહી નહીં.', 'મને એવું ન લાગ્યું કે મારી વાત સાંભળવામાં આવી.', 'નાની બાબતો પર ધ્યાન ઓછું રહ્યું.', 'સેવાનું સ્તર અપેક્ષા કરતાં ઓછું લાગ્યું.'],
  },
};
