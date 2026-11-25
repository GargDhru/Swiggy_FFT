export function LoadingSkeleton({ className = 'h-24 w-full' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-neutral-200/70 ${className}`}
      aria-hidden="true"
    />
  );
}

export function DemoBadge({ label = 'Sample Demo Data' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FC8019]/30 bg-[#FC8019]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#C25700]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#FC8019]" />
      {label}
    </span>
  );
}
