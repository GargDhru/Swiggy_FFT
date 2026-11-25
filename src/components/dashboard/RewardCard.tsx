import { Award, CheckCircle2 } from 'lucide-react';
import type { Reward } from '../../types';

interface RewardCardProps {
  reward: Reward;
  userPoints: number;
  isRedeemed: boolean;
  onRedeem: (id: string) => void;
}

export function RewardCard({
  reward,
  userPoints,
  isRedeemed,
  onRedeem,
}: RewardCardProps) {
  const canAfford = userPoints >= reward.pointsCost;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FC8019]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#C25700]">
            <Award className="h-3 w-3" />
            {reward.pointsCost} pts
          </span>
          <span className="text-xs font-semibold text-[#16A34A]">{reward.valueLabel}</span>
        </div>
        <h3 className="mt-3 text-sm font-bold text-[#171717]">{reward.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#737373]">{reward.description}</p>
      </div>

      <button
        type="button"
        disabled={isRedeemed || !canAfford}
        onClick={() => onRedeem(reward.id)}
        className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
          isRedeemed
            ? 'bg-[#16A34A]/10 text-[#16A34A]'
            : canAfford
              ? 'bg-[#171717] text-white hover:bg-[#FC8019]'
              : 'cursor-not-allowed bg-neutral-100 text-[#737373]'
        }`}
      >
        {isRedeemed ? (
          <>
            <CheckCircle2 className="h-4 w-4" /> Redeemed (Demo)
          </>
        ) : canAfford ? (
          'Redeem Simulated Reward'
        ) : (
          `Need ${reward.pointsCost - userPoints} more pts`
        )}
      </button>
    </div>
  );
}
