export function FormField({
  label,
  error,
  hint,
  required = false,
  htmlFor,
  children,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-xs font-semibold text-[#334155]">
          {label}
          {required && <span className="text-[#B91C1C] ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-[#B91C1C]" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[#64748B]">{hint}</p>
      ) : null}
    </div>
  );
}

export const inputClassName = (hasError = false) =>
  `w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border rounded-lg transition-colors placeholder:text-[#94A3B8] ${
    hasError
      ? 'border-[#DC2626] focus:border-[#B91C1C]'
      : 'border-[#D0D5DD] hover:border-[#94A3B8] focus:border-[#1A2250]'
  }`;
