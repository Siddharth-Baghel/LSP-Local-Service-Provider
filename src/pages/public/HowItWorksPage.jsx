import { Link } from 'react-router-dom';
import { Calendar, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FAQS } from '../../data/initialState';
import { useLanguage } from '../../context/LanguageContext';

export function HowItWorksPage() {
  const { t, language } = useLanguage();

  const enquiryPoints =
    language === 'hi'
      ? [
          'प्रोजेक्ट लक्ष्य और डिलीवरेबल्स साझा करें',
          '₹ में अनुमानित बजट रेंज निर्दिष्ट करें',
          'लक्षित पूर्णता तिथि तय करें',
          'सीधा उत्तर और समयसीमा प्राप्त करें',
        ]
      : [
          'Share project goals and deliverables',
          'Specify estimated budget range in ₹',
          'Set target completion date',
          'Receive direct response & timeline',
        ];

  const bookingPoints =
    language === 'hi'
      ? [
          'स्पष्ट दर के साथ सूचीबद्ध सेवा चुनें',
          'पसंदीदा तिथि और उपलब्ध समय स्लॉट चुनें',
          'अपना भोपाल पता और नोट्स जोड़ें',
          'लंबित से पूर्ण तक स्थिति ट्रैक करें',
        ]
      : [
          'Select a listed service with clear rate',
          'Pick preferred date & available time slot',
          'Add your Bhopal address and notes',
          'Track status from Pending to Completed',
        ];

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
          {t('howPage.title')}
        </h1>
        <p className="text-base text-[#64748B] mt-3 leading-relaxed">
          {t('howPage.subtitle')}
        </p>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#F3F4FA] text-[#1A2250] flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold text-[#0F172A]">{t('howPage.projTitle')}</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            {t('howPage.projDesc')}
          </p>
          <ul className="space-y-2 text-sm text-[#334155] pt-2">
            {enquiryPoints.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-7 bg-white border border-[#E4E7EC] rounded-2xl space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-semibold text-[#0F172A]">{t('howPage.bkgTitle')}</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            {t('howPage.bkgDesc')}
          </p>
          <ul className="space-y-2 text-sm text-[#334155] pt-2">
            {bookingPoints.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-5">
        <h2 className="text-2xl font-bold text-[#0F172A]">{t('howPage.commonQ')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FAQS.map((faq) => (
            <div key={faq.q} className="p-6 bg-white border border-[#E4E7EC] rounded-2xl">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-2">{faq.q}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="p-8 bg-[#1A2250] text-white rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="text-xl font-semibold">{t('howPage.ctaTitle')}</h2>
          <p className="text-sm text-slate-300 mt-1">
            {t('howPage.ctaDesc')}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold bg-white text-[#1A2250] rounded-lg"
          >
            {t('nav.explorePros')}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/register?role=professional"
            className="px-5 py-2.5 text-sm font-semibold text-white border border-white/25 rounded-lg"
          >
            {t('howPage.joinAsPro')}
          </Link>
        </div>
      </div>
    </div>
  );
}
