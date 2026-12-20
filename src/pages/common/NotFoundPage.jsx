import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <p className="font-mono text-xs font-medium text-[#0F766E]">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">Page not found</h1>
      <p className="text-sm text-[#64748B] max-w-md">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-xl"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
}
