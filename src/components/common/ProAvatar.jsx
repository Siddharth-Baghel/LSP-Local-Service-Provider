import { useState } from 'react';
import { getInitials } from '../../utils/formatters';

export function ProAvatar({ name, src, tone = 'bg-[#1A2250] text-white', size = 'md', className = '' }) {
  const [failed, setFailed] = useState(false);

  const sizeClasses = {
    xs: 'w-8 h-8 text-[11px] rounded-lg',
    sm: 'w-10 h-10 text-xs rounded-lg',
    md: 'w-12 h-12 text-sm rounded-xl',
    lg: 'w-16 h-16 text-lg rounded-xl',
    xl: 'w-24 h-24 text-2xl rounded-2xl',
    card: 'w-full h-full text-2xl rounded-xl',
  };

  const baseClass = sizeClasses[size] || sizeClasses.md;

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'Professional portrait'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${baseClass} object-cover object-top shrink-0 bg-[#F2F4F7] ${className}`}
      />
    );
  }

  return (
    <div
      className={`${baseClass} ${tone} shrink-0 flex items-center justify-center font-semibold tracking-tight select-none relative overflow-hidden ${className}`}
      aria-label={name}
    >
      <span
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(255,255,255,0.45), transparent 55%)',
        }}
        aria-hidden="true"
      />
      <span className="relative z-10">{getInitials(name)}</span>
    </div>
  );
}
