export function StatCard({ label, value, helper, icon: Icon, trend }) {
  return (
    <div className="p-5 bg-white border border-[#E4E7EC] rounded-2xl flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-[#64748B]">{label}</span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-[#F3F4FA] text-[#1A2250] flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
          {value}
        </span>
        {trend && (
          <span className="text-xs font-medium text-[#0F766E] tabular-nums whitespace-nowrap">
            {trend}
          </span>
        )}
      </div>
      {helper && <p className="text-xs text-[#64748B]">{helper}</p>}
    </div>
  );
}
