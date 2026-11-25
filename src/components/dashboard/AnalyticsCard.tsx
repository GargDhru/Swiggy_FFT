import type { LucideIcon } from 'lucide-react';

interface AnalyticsCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon: LucideIcon;
  accent?: 'orange' | 'green' | 'neutral';
}

export function AnalyticsCard({
  label,
  value,
  helper,
  icon: Icon,
  accent = 'neutral',
}: AnalyticsCardProps) {
  const iconStyles = {
    orange: 'bg-[#FC8019]/10 text-[#FC8019]',
    green: 'bg-[#16A34A]/10 text-[#16A34A]',
    neutral: 'bg-neutral-100 text-[#171717]',
  }[accent];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs transition hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#737373]">{label}</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#171717]">{value}</p>
          {helper && <p className="mt-1 text-xs text-[#737373]">{helper}</p>}
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconStyles}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
