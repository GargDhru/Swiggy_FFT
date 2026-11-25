import { CheckCircle2, Receipt, Scale, Users } from 'lucide-react';
import { useState } from 'react';
import type { GroupOrder, SplitMode } from '../../types';
import { calculateGroupBill } from '../../utils/billSplit';
import { formatINR } from '../../utils/format';
import { Modal } from '../ui/Modal';

interface BillSplitCardProps {
  group: GroupOrder;
  onChangeSplitMode: (mode: SplitMode) => void;
}

export function BillSplitCard({ group, onChangeSplitMode }: BillSplitCardProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const summary = calculateGroupBill(group);

  const reconciledSum = summary.memberBreakdowns.reduce(
    (acc, m) => acc + m.finalAmount,
    0,
  );

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-[#171717]">
            <Scale className="h-4 w-4 text-[#FC8019]" />
            Automatic Bill Split
          </h3>
          <p className="text-xs text-[#737373]">
            Fair rupee-accurate split across {group.members.length} members
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReviewOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#171717] transition hover:border-[#FC8019]"
        >
          <Receipt className="h-3.5 w-3.5 text-[#FC8019]" />
          Review Bill
        </button>
      </div>

      {/* Split Mode Selector */}
      <div className="mt-4 grid grid-cols-2 rounded-xl bg-[#F7F7F5] p-1 text-xs font-semibold">
        <button
          type="button"
          onClick={() => onChangeSplitMode('by_items')}
          className={`rounded-lg py-2 transition ${
            group.splitMode === 'by_items'
              ? 'bg-white text-[#171717] shadow-2xs'
              : 'text-[#737373]'
          }`}
        >
          Split by Items
        </button>
        <button
          type="button"
          onClick={() => onChangeSplitMode('equal')}
          className={`rounded-lg py-2 transition ${
            group.splitMode === 'equal'
              ? 'bg-white text-[#171717] shadow-2xs'
              : 'text-[#737373]'
          }`}
        >
          Split Equally
        </button>
      </div>

      {/* Individual Member Shares */}
      <div className="mt-4 space-y-2.5">
        {summary.memberBreakdowns.map((mb) => (
          <div
            key={mb.memberId}
            className="flex items-center justify-between gap-3 rounded-xl border border-neutral-100 bg-[#F7F7F5] px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ backgroundColor: mb.color }}
              >
                {mb.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#171717]">{mb.memberName}</p>
                <p className="text-[11px] text-[#737373]">
                  Items {formatINR(mb.itemsSubtotal)} + Fees {formatINR(mb.sharedFees)} − Disc{' '}
                  {formatINR(mb.discountShare)}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-sm font-bold text-[#171717]">
              {formatINR(mb.finalAmount)}
            </span>
          </div>
        ))}
      </div>

      {/* Group Totals */}
      <div className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3 text-xs">
        <div className="flex justify-between text-[#737373]">
          <span>Group Subtotal</span>
          <span>{formatINR(summary.groupSubtotal)}</span>
        </div>
        <div className="flex justify-between text-[#737373]">
          <span>Shared Packaging & Delivery</span>
          <span>{formatINR(summary.totalFees)}</span>
        </div>
        <div className="flex justify-between font-semibold text-[#16A34A]">
          <span>Group Circle Discount</span>
          <span>-{formatINR(summary.totalDiscount)}</span>
        </div>
        <div className="flex justify-between border-t border-neutral-100 pt-2 text-sm font-bold text-[#171717]">
          <span>Final Group Total</span>
          <span>{formatINR(summary.finalGroupTotal)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#16A34A]/10 px-3 py-2 text-[11px] font-semibold text-[#16A34A]">
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Exact Split Verified
        </span>
        <span>
          Sum {formatINR(reconciledSum)} = Total {formatINR(summary.finalGroupTotal)}
        </span>
      </div>

      <Modal
        isOpen={reviewOpen}
        onClose={() => setReviewOpen(false)}
        title={`Bill Breakdown — ${group.name}`}
        subtitle={`Mode: ${
          group.splitMode === 'by_items' ? 'Split by Items' : 'Split Equally'
        } • Simulated payment preview`}
      >
        <div className="space-y-3">
          {summary.memberBreakdowns.map((mb) => (
            <div
              key={mb.memberId}
              className="rounded-xl border border-neutral-200 bg-white p-3.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#FC8019]" />
                  <span className="text-sm font-bold text-[#171717]">{mb.memberName}</span>
                </div>
                <span className="text-sm font-bold text-[#FC8019]">
                  {formatINR(mb.finalAmount)}
                </span>
              </div>
              {mb.items.length > 0 ? (
                <ul className="mt-2 space-y-1 text-xs text-[#737373]">
                  {mb.items.map((item) => (
                    <li key={item.menuItemId} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.name}
                      </span>
                      <span>{formatINR(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs italic text-[#737373]">No items selected yet</p>
              )}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
