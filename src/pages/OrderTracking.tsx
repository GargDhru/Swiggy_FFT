import { Clock, MapPin, RefreshCw, Users } from 'lucide-react';
import { PickupTimeline } from '../components/checkout/PickupTimeline';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/format';

interface OrderTrackingProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function OrderTracking({ onOpenAuth }: OrderTrackingProps) {
  const { orders, advanceOrderPickupStatus } = useApp();

  return (
    <AppShell
      title="Order History & Simulated Tracking"
      subtitle="Track active and past demo orders with manual stage simulation."
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs">
          <p className="text-xs text-[#737373]">
            This tracker demonstrates fulfillment milestones locally. It is not connected to
            live Swiggy kitchen telemetry.
          </p>
          <DemoBadge label="Simulated Status Updates" />
        </div>

        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-[#171717]">{order.id}</span>
                  {order.isGroupOrder && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FC8019]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#C25700]">
                      <Users className="h-3 w-3" />
                      Group ({order.groupMemberCount ?? 2} members)
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-base font-bold text-[#171717]">
                  {order.restaurantName}
                </h3>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-[#737373]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                    {order.pickupLocation}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {order.estimatedMins > 0
                      ? `Est. ${order.estimatedMins} mins`
                      : 'Ready / Completed'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="text-lg font-bold text-[#171717]">
                  {formatINR(order.total)}
                </span>
                {order.pickupStatus !== 'collected' && (
                  <button
                    type="button"
                    onClick={() => advanceOrderPickupStatus(order.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#171717] transition hover:border-[#FC8019]"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-[#FC8019]" />
                    Simulate Next Stage
                  </button>
                )}
              </div>
            </div>

            <PickupTimeline status={order.pickupStatus} />

            <div className="rounded-xl bg-[#F7F7F5] p-3.5 text-xs">
              <p className="font-semibold text-[#171717]">Items</p>
              <ul className="mt-1.5 space-y-1 text-[#737373]">
                {order.items.map((item, idx) => (
                  <li key={`${item.menuItemId}-${idx}`} className="flex justify-between">
                    <span>
                      {item.quantity}× {item.name}
                    </span>
                    <span>{formatINR(item.unitPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
