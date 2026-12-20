export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 bg-white border border-[#E4E7EC] rounded-2xl">
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-[#F3F4FA] text-[#1A2250] flex items-center justify-center mb-4">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#0F172A] mb-1.5">{title}</h3>
      {description && (
        <p className="text-sm text-[#64748B] max-w-md mb-5 leading-relaxed">{description}</p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1A2250] hover:bg-[#252E68] rounded-lg transition-colors whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
