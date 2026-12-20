import {
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  Award,
  Ban,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STATUS_STYLES = {
  Pending: {
    classes: 'text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]',
    icon: Clock,
  },
  Accepted: {
    classes: 'text-[#1A2250] bg-[#F1F3FA] border-[#C7D0EA]',
    icon: CheckCircle2,
  },
  'In Progress': {
    classes: 'text-[#5B4B8A] bg-[#F5F3FA] border-[#DDD6FE]',
    icon: Loader2,
  },
  Completed: {
    classes: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]',
    icon: Award,
  },
  Settled: {
    classes: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]',
    icon: CheckCircle2,
  },
  Rejected: {
    classes: 'text-[#991B1B] bg-[#FEF2F2] border-[#FECACA]',
    icon: XCircle,
  },
  Cancelled: {
    classes: 'text-[#475569] bg-[#F8FAFC] border-[#CBD5E1]',
    icon: Ban,
  },
};

export function StatusBadge({ status }) {
  const { localizeStatus } = useLanguage();
  const config = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${config.classes}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{localizeStatus(status)}</span>
    </span>
  );
}
