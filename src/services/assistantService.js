/**
 * Modular LSP AI Assistant Service.
 *
 * Currently runs a fast, context-aware local demo engine over live LSP
 * categories and Bhopal professionals. To connect to Gemini in production,
 * set `ASSISTANT_CONFIG.mode = 'api'` and point `endpoint` to a server-side
 * proxy route (e.g. `POST /api/assistant`) that calls `@google/genai` using
 * a server-side secret. Never expose API keys in frontend code.
 */

import { CATEGORIES } from '../data/categories';
import { AREA_NAMES } from '../data/locations';
import { formatCurrency } from '../utils/formatters';

export const ASSISTANT_CONFIG = {
  mode: import.meta.env.VITE_ASSISTANT_MODE || 'local',
  endpoint: import.meta.env.VITE_ASSISTANT_ENDPOINT || '/api/assistant',
};

const KEYWORD_MAP = [
  { cat: 'skilled', sub: 'Electrician', terms: ['electrician', 'wiring', 'mcb', 'fan', 'inverter', 'light', 'bijli', 'बिजली', 'इलेक्ट्रीशियन'] },
  { cat: 'skilled', sub: 'Plumber', terms: ['plumber', 'pipe', 'leak', 'tap', 'bathroom', 'nal', 'प्लंबर', 'पानी'] },
  { cat: 'skilled', sub: 'Carpenter', terms: ['carpenter', 'wood', 'door', 'wardrobe', 'furniture', 'badhai', 'बढ़ई', 'फर्नीचर'] },
  { cat: 'skilled', sub: 'AC Technician', terms: ['ac', 'air conditioner', 'cooling', 'gas refill', 'hvac', 'एसी', 'तकनीशियन'] },
  { cat: 'creative', sub: 'UI/UX Designer', terms: ['ui', 'ux', 'figma', 'product design', 'brand', 'डिज़ाइन', 'ब्रांड'] },
  { cat: 'creative', sub: 'Graphic Designer', terms: ['graphic', 'logo', 'poster', 'packaging', 'brochure', 'लोगो', 'ग्राफिक'] },
  { cat: 'creative', sub: 'Photographer', terms: ['photographer', 'photo', 'portrait', 'shoot', 'camera', 'फ़ोटो', 'फोटो'] },
  { cat: 'creative', sub: 'Video Editor', terms: ['video', 'editor', 'reel', 'motion', 'वीडियो'] },
  { cat: 'technical', sub: 'Web Developer', terms: ['web', 'website', 'developer', 'react', 'frontend', 'backend', 'spring boot', 'वेबसाइट', 'डेवलपर'] },
  { cat: 'technical', sub: 'Mobile App Developer', terms: ['app', 'mobile', 'flutter', 'android', 'ios', 'ऐप'] },
  { cat: 'technical', sub: 'Computer Technician', terms: ['laptop', 'computer', 'pc', 'ssd', 'repair', 'लैपटॉप', 'कंप्यूटर'] },
  { cat: 'technical', sub: 'IT Support', terms: ['it support', 'wifi', 'network', 'router', 'नेटवर्क'] },
  { cat: 'education', sub: 'Home Tutor', terms: ['tutor', 'maths', 'physics', 'science', 'cbse', 'icse', 'coaching', 'ट्यूटर', 'पढ़ाई', 'गणित'] },
  { cat: 'education', sub: 'Music Teacher', terms: ['music', 'guitar', 'singing', 'संगीत', 'गिटार'] },
  { cat: 'education', sub: 'Language Trainer', terms: ['english', 'ielts', 'language', 'speaking', 'अंग्रेज़ी', 'भाषा'] },
  { cat: 'education', sub: 'Coding Instructor', terms: ['coding', 'python', 'java', 'dsa', 'कोडिंग'] },
  { cat: 'personal', sub: 'Makeup Artist', terms: ['makeup', 'bridal', 'beautician', 'makeover', 'मेकअप', 'ब्राइडल'] },
  { cat: 'personal', sub: 'Yoga Instructor', terms: ['yoga', 'pranayama', 'meditation', 'योग', 'प्राणायाम'] },
  { cat: 'personal', sub: 'Fitness Trainer', terms: ['fitness', 'gym', 'trainer', 'workout', 'फिटनेस'] },
  { cat: 'events', sub: 'Event Planner', terms: ['event', 'planner', 'reception', 'corporate', 'इवेंट'] },
  { cat: 'events', sub: 'Wedding Photographer', terms: ['wedding', 'marriage', 'shaadi', 'शादी', 'विवाह'] },
  { cat: 'events', sub: 'Caterer', terms: ['caterer', 'catering', 'food', 'menu', 'केटरिंग', 'खाना'] },
];

export async function generateAssistantReply({ message, language = 'en', professionals = [] }) {
  // Future server-side Gemini hook
  if (ASSISTANT_CONFIG.mode === 'api') {
    const res = await fetch(ASSISTANT_CONFIG.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language }),
    });
    if (!res.ok) throw new Error('Assistant endpoint unavailable');
    return res.json();
  }

  // Simulate natural response latency
  await new Promise((r) => setTimeout(r, 340));

  const q = String(message || '').trim().toLowerCase();
  const isHi = language === 'hi' || /[\u0900-\u097F]/.test(q);

  const matchedArea = AREA_NAMES.find((a) => q.includes(a.toLowerCase()));

  // 1. Provider registration / onboarding intent
  if (
    /register|join|become.*pro|provider|list my service|signup|sign up|ऑनबोर्ड|सेवा प्रदाता|पंजीकरण|जुड़ें|प्रोफ़ाइल बना/.test(q)
  ) {
    return {
      text: isHi
        ? 'LSP (लोकल सर्विस प्रोवाइडर) पर सेवा प्रदाता के रूप में जुड़ना बहुत आसान है:\n1. Sign Up पेज पर "सेवा प्रदाता" भूमिका चुनें।\n2. अपनी श्रेणी, पेशेवर शीर्षक, अनुभव और भोपाल का क्षेत्र दर्ज करें।\n3. अपने डैशबोर्ड से सेवाएं, ₹ शुल्क, पोर्टफोलियो और कार्य समय जोड़ें।'
        : 'Joining LSP (Local Service Provider) as a professional takes just 3 steps:\n1. Open Sign Up and choose the "Professional" role.\n2. Enter your category, title, experience, and Bhopal service area.\n3. Use your Professional Studio dashboard to add INR pricing, portfolio samples, and working hours.',
      links: [
        { label: isHi ? 'सेवा प्रदाता पंजीकरण' : 'Register as a Professional', to: '/register?role=professional' },
        { label: isHi ? 'यह कैसे काम करता है' : 'See How It Works', to: '/how-it-works' },
      ],
      quickReplies: isHi
        ? ['LSP में कौन सी श्रेणियां हैं?', 'डेमो खाते से कैसे देखें?']
        : ['Which categories does LSP offer?', 'How do enquiries work?'],
    };
  }

  // 2. How booking vs enquiry works
  if (/how.*book|book.*service|appointment|enquiry|difference|process|कैसे बुक|बुकिंग|पूछताछ|प्रक्रिया/.test(q)) {
    return {
      text: isHi
        ? 'LSP पर दो प्रकार की बुकिंग होती हैं:\n• प्रोजेक्ट पूछताछ (Project Enquiry): डिज़ाइनरों, डेवलपर्स, फ़ोटोग्राफ़रों और इवेंट प्लानर्स के लिए — आप बजट और समयसीमा भेजते हैं।\n• सेवा बुकिंग (Service Booking): इलेक्ट्रीशियन, ट्यूटर, AC तकनीशियन और योग प्रशिक्षकों के लिए — आप तारीख, समय और पता चुनकर सीधा अपॉइंटमेंट बुक करते हैं।'
        : 'LSP supports two clear ways to hire local professionals:\n• Project Enquiry: Best for custom work (designers, developers, photographers, events) where you share scope, budget range, and target date.\n• Service Booking: Best for scheduled visits (electricians, tutors, AC technicians, yoga coaches) where you pick a service, date, time slot, and address.',
      links: [
        { label: isHi ? 'सभी विशेषज्ञ खोजें' : 'Explore Professionals', to: '/explore' },
        { label: isHi ? 'प्रक्रिया तुलना देखें' : 'Compare Workflows', to: '/how-it-works' },
      ],
      quickReplies: isHi
        ? ['मुझे भोपाल में इलेक्ट्रीशियन चाहिए', 'वेब डेवलपर खोजें']
        : ['Find an electrician in Bhopal', 'Find a web developer'],
    };
  }

  // 3. Categories overview
  if (/categor|what service|all service|list of|offer|श्रेणी|श्रेणियां|कौन सी सेवा/.test(q)) {
    const names = CATEGORIES.map((c) => c.name).join(', ');
    return {
      text: isHi
        ? 'LSP एक सभी-श्रेणी का स्थानीय सेवा प्लेटफ़ॉर्म है। वर्तमान में भोपाल में 6 प्रमुख श्रेणियां उपलब्ध हैं:\n• क्रिएटिव (डिज़ाइनर, फ़ोटोग्राफ़र, वीडियो एडिटर)\n• टेक्निकल (वेब/ऐप डेवलपर, कंप्यूटर रिपेयर, IT)\n• शिक्षा (होम ट्यूटर, संगीत, भाषा, कोडिंग)\n• व्यक्तिगत सेवाएं (मेकअप, योग, फिटनेस)\n• कुशल सेवाएं (इलेक्ट्रीशियन, प्लंबर, बढ़ई, AC)\n• इवेंट सेवाएं (प्लानिंग, वेडिंग फ़ोटो, केटरिंग)'
        : `LSP is an all-category local service marketplace covering 6 major groups in Bhopal: ${names}. Both independent professionals and local businesses are supported.`,
      links: [{ label: isHi ? 'सभी श्रेणियां देखें' : 'Browse All Categories', to: '/categories' }],
      quickReplies: isHi
        ? ['मुझे होम ट्यूटर चाहिए', 'मुझे वेडिंग फ़ोटोग्राफ़र चाहिए']
        : ['I need a home tutor', 'I need a wedding photographer'],
    };
  }

  // 4. Match specific skill / subcategory / category against LIVE professionals
  const matchedKeyword = KEYWORD_MAP.find((entry) => entry.terms.some((term) => q.includes(term)));
  if (matchedKeyword) {
    let matches = professionals.filter(
      (p) => p.subcategory === matchedKeyword.sub || (p.title || '').toLowerCase().includes(matchedKeyword.sub.toLowerCase())
    );
    if (matches.length === 0) {
      matches = professionals.filter((p) => p.category === matchedKeyword.cat);
    }
    if (matchedArea) {
      const areaMatches = matches.filter((p) => p.area === matchedArea || p.serviceAreas?.includes(matchedArea));
      if (areaMatches.length > 0) matches = areaMatches;
    }

    const top = matches.slice(0, 2);
    if (top.length > 0) {
      const listText = top
        .map((p) => `• ${p.name} (${p.area}, ${p.rating.toFixed(1)}★) — ${formatCurrency(p.startingPrice)}/${p.priceUnit}`)
        .join('\n');

      return {
        text: isHi
          ? `${matchedKeyword.sub} के लिए भोपाल में ये शीर्ष विशेषज्ञ उपलब्ध हैं:\n${listText}\nआप नीचे दिए गए लिंक से उनकी पूरी प्रोफ़ाइल देख सकते हैं या सीधे संपर्क कर सकते हैं।`
          : `Here are recommended ${matchedKeyword.sub} professionals in Bhopal${matchedArea ? ` near ${matchedArea}` : ''}:\n${listText}\nOpen a profile to compare reviews, service pricing, and availability.`,
        links: [
          ...top.map((p) => ({ label: `${p.name} — ${p.area}`, to: `/professionals/${p.id}` })),
          {
            label: isHi ? `सभी ${matchedKeyword.sub} देखें` : `See all in ${matchedKeyword.cat}`,
            to: `/explore?category=${matchedKeyword.cat}&q=${encodeURIComponent(matchedKeyword.sub)}`,
          },
        ],
        quickReplies: isHi
          ? ['सेवा कैसे बुक करें?', 'अन्य श्रेणियां दिखाएं']
          : ['How do I book a service?', 'Show all categories'],
      };
    }
  }

  // 5. Location / Bhopal area query
  if (/bhopal|mp nagar|arera|shahpura|kolar|hoshangabad|bhel|new market|area|location|भोपाल|क्षेत्र/.test(q)) {
    const areaText = AREA_NAMES.join(', ');
    return {
      text: isHi
        ? `वर्तमान में LSP भोपाल, मध्य प्रदेश के इन प्रमुख क्षेत्रों में सेवा प्रदान करता है: ${areaText}। आप "विशेषज्ञ खोजें" पेज पर अपने नज़दीकी क्षेत्र या मानचित्र दृश्य से फ़िल्टर कर सकते हैं।`
        : `LSP currently covers 7 key Bhopal localities: ${areaText}. Use the locality selector or the schematic Area Map view on the Explore page to find nearby talent.`,
      links: [
        {
          label: matchedArea ? `Explore ${matchedArea}` : isHi ? 'भोपाल में खोजें' : 'Explore Bhopal Directory',
          to: matchedArea ? `/explore?area=${encodeURIComponent(matchedArea)}` : '/explore',
        },
      ],
      quickReplies: isHi
        ? ['मुझे भोपाल में इलेक्ट्रीशियन चाहिए', 'सेवा प्रदाता के रूप में जुड़ें']
        : ['Find a photographer', 'Register as a provider'],
    };
  }

  // 6. Pricing / payment / demo inquiry
  if (/price|cost|charge|fee|rupee|inr|pay|शुल्क|कीमत|पैसा|खर्च|बजट/.test(q)) {
    return {
      text: isHi
        ? 'LSP पर सभी शुल्क पारदर्शी रूप से भारतीय रुपये (₹) में प्रोफ़ाइल पर पहले ही दिखाए जाते हैं। अपॉइंटमेंट अनुरोध भेजते समय कोई अग्रिम ऑनलाइन शुल्क नहीं कटता — आप विशेषज्ञ के साथ विवरण की पुष्टि कर सकते हैं।'
        : 'All listed prices on LSP are shown upfront in Indian Rupees (₹) directly on each professional profile. Submitting a booking request or project enquiry charges nothing in advance.',
      links: [{ label: isHi ? 'कीमत के अनुसार तुलना करें' : 'Compare Prices in Explore', to: '/explore?sort=price_asc' }],
      quickReplies: isHi ? ['सेवा कैसे बुक करें?', 'LSP में कौन सी श्रेणियां हैं?'] : ['How do I book a service?', 'Which categories does LSP offer?'],
    };
  }

  // 7. Greeting / generic helpful fallback
  if (/^(hi|hello|hey|namaste|नमस्ते|हाय|हेलो)/i.test(q)) {
    return {
      text: isHi
        ? 'नमस्ते! मैं LSP AI Assistant हूँ। बताएं — आपको भोपाल में किस सेवा की आवश्यकता है? (जैसे: इलेक्ट्रीशियन, वेब डेवलपर, फ़ोटोग्राफ़र, होम ट्यूटर या मेकअप आर्टिस्ट)'
        : 'Hello! I am LSP AI Assistant. Tell me what local service you are looking for in Bhopal — like an electrician, web developer, tutor, photographer, or yoga instructor — and I will guide you.',
      links: [{ label: isHi ? 'विशेषज्ञ खोजें' : 'Explore Professionals', to: '/explore' }],
      quickReplies: isHi
        ? ['मुझे इलेक्ट्रीशियन चाहिए', 'LSP में कौन सी श्रेणियां हैं?', 'सेवा प्रदाता बनें']
        : ['I need an electrician', 'Which categories does LSP offer?', 'Register as a provider'],
    };
  }

  return {
    text: isHi
      ? 'मैं आपकी मदद करने के लिए यहाँ हूँ! कृपया सेवा का नाम बताएं (जैसे: इलेक्ट्रीशियन, प्लंबर, वेब डेवलपर, ट्यूटर, फ़ोटोग्राफ़र, योग), या पूछें कि बुकिंग और पंजीकरण कैसे काम करता है।'
      : 'I can help you discover Bhopal professionals, understand categories, compare Project Enquiry vs Service Booking, or register as a service provider. Try asking for a specific skill like "web developer", "AC technician", or "home tutor".',
    links: [
      { label: isHi ? 'विशेषज्ञ खोजें' : 'Explore Directory', to: '/explore' },
      { label: isHi ? 'सभी श्रेणियां' : 'Browse Categories', to: '/categories' },
    ],
    quickReplies: isHi
      ? ['मुझे भोपाल में इलेक्ट्रीशियन चाहिए', 'सेवा कैसे बुक करें?', 'सेवा प्रदाता पंजीकरण']
      : ['I need an electrician in Bhopal', 'How do I book a service?', 'How can I register as a professional?'],
  };
}
