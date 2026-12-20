import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function NotFoundPage() {
  const { language } = useLanguage();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <p className="font-mono text-xs font-medium text-[#0F766E]">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
        {language === 'hi' ? 'पेज नहीं मिला' : 'Page not found'}
      </h1>
      <p className="text-sm text-[#64748B] max-w-md">
        {language === 'hi'
          ? 'आप जिस पेज की तलाश कर रहे हैं वह उपलब्ध नहीं है या हटा दिया गया है।'
          : 'The page you are looking for does not exist or may have moved.'}
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-xl"
      >
        <ArrowLeft className="w-4 h-4" />
        {language === 'hi' ? 'होम पर वापस जाएं' : 'Back to Home'}
      </Link>
    </div>
  );
}
