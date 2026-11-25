import { ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { GroupOrder } from '../../types';
import { calculateGroupBill, getMemberCompletionCount } from '../../utils/billSplit';
import { formatINR } from '../../utils/format';

interface GroupOrderCardProps {
  group: GroupOrder;
}

export function GroupOrderCard({ group }: GroupOrderCardProps) {
  const { completed, total } = getMemberCompletionCount(group.members);
  const bill = calculateGroupBill(group);
  const progressPct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs transition hover:border-[#FC8019]/50 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FC8019]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#C25700]">
              {group.status === 'open' ? 'Open Circle' : 'Order Placed'}
            </span>
            <h3 className="mt-2 text-base font-bold text-[#171717]">{group.name}</h3>
            <p className="text-xs font-medium text-[#737373]">{group.restaurantName}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-[#737373]">Group Total</p>
            <p className="text-base font-bold text-[#171717]">
              {formatINR(bill.finalGroupTotal)}
            </p>
          </div>
        </div>

        {/* Member avatars */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex -space-x-2">
            {group.members.slice(0, 5).map((m) => (
              <span
                key={m.id}
                title={m.name}
                className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white"
                style={{ backgroundColor: m.color }}
              >
                {m.initials}
              </span>
            ))}
          </div>
          <span className="text-xs font-semibold text-[#171717]">
            {completed} of {total} friends ready
          </span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
          <div
            className="h-full rounded-full bg-[#FC8019] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#737373]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
            {group.pickupLocationName}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {group.deadlineLabel}
          </span>
        </div>
      </div>

      <Link
        to={`/groups/${group.id}`}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#FC8019]"
      >
        <Users className="h-3.5 w-3.5" />
        Open Group & Split Bill
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
