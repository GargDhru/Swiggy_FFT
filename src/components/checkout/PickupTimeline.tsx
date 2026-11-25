import { CheckCircle2, ChefHat, PackageCheck, ShoppingBag } from 'lucide-react';
import type { PickupStatus } from '../../types';

const STEPS: { key: PickupStatus; label: string; icon: typeof ShoppingBag }[] = [
  { key: 'placed', label: 'Order Placed', icon: ShoppingBag },
  { key: 'preparing', label: 'Restaurant Preparing', icon: ChefHat },
  { key: 'ready', label: 'Ready for Pickup', icon: PackageCheck },
  { key: 'collected', label: 'Collected', icon: CheckCircle2 },
];

export function PickupTimeline({ status }: { status: PickupStatus }) {
  const activeIdx = STEPS.findIndex((s) => s.key === status);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {STEPS.map((step, idx) => {
        const Icon = step.icon;
        const isDone = idx <= activeIdx;
        const isCurrent = idx === activeIdx;

        return (
          <div
            key={step.key}
            className={`flex flex-col items-start rounded-xl border p-3 transition ${
              isCurrent
                ? 'border-[#FC8019] bg-[#FC8019]/10'
                : isDone
                  ? 'border-[#16A34A]/30 bg-[#16A34A]/5'
                  : 'border-neutral-200 bg-[#F7F7F5] opacity-60'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Icon
                className={`h-4 w-4 ${
                  isCurrent
                    ? 'text-[#FC8019]'
                    : isDone
                      ? 'text-[#16A34A]'
                      : 'text-[#737373]'
                }`}
              />
              {isDone && (
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              )}
            </div>
            <p className="mt-2 text-xs font-bold text-[#171717]">{step.label}</p>
          </div>
        );
      })}
    </div>
  );
}
