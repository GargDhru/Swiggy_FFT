import { Award, IndianRupee, Sparkles } from 'lucide-react';
import { AnalyticsCard } from '../components/dashboard/AnalyticsCard';
import { RewardCard } from '../components/dashboard/RewardCard';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { DEMO_REWARDS } from '../data/mockData';
import { formatINR } from '../utils/format';

interface RewardsProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function Rewards({ onOpenAuth }: RewardsProps) {
  const { profile, redeemedRewardIds, transactions, redeemReward } = useApp();
  const nextGoal = 400;
  const progressPct = Math.min(100, Math.round((profile.rewardPoints / nextGoal) * 100));

  return (
    <AppShell
      title="Student Rewards & Circle Points"
      subtitle="Simulated loyalty program rewarding group orders and campus pickups."
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <AnalyticsCard
            label="Available Circle Points"
            value={profile.rewardPoints}
            helper="Simulated demo balance"
            icon={Award}
            accent="orange"
          />
          <AnalyticsCard
            label="Total Student Savings"
            value={formatINR(profile.totalSavings)}
            helper="Across solo & group orders"
            icon={IndianRupee}
            accent="green"
          />
          <div className="rounded-2xl border border-[#FC8019]/30 bg-gradient-to-br from-[#FC8019]/10 to-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#C25700]">Next Milestone</span>
              <Sparkles className="h-4 w-4 text-[#FC8019]" />
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#171717]">
              Earn 50 Circle Points on your next eligible group order.
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-[#FC8019]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-[#737373]">
              {profile.rewardPoints} / {nextGoal} pts to Gold Campus Tier (Demo)
            </p>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#171717]">Available Demo Rewards</h2>
            <DemoBadge label="Simulated Rewards Only" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {DEMO_REWARDS.map((reward) => (
              <RewardCard
                key={reward.id}
                reward={reward}
                userPoints={profile.rewardPoints}
                isRedeemed={redeemedRewardIds.includes(reward.id)}
                onRedeem={redeemReward}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
          <h2 className="mb-3 text-base font-bold text-[#171717]">Reward History</h2>
          <div className="divide-y divide-neutral-100">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-3 text-xs">
                <div>
                  <p className="font-semibold text-[#171717]">{tx.title}</p>
                  <p className="text-[#737373]">{tx.dateLabel}</p>
                </div>
                <span
                  className={`font-bold ${
                    tx.pointsDelta > 0 ? 'text-[#16A34A]' : 'text-[#FC8019]'
                  }`}
                >
                  {tx.pointsDelta > 0 ? `+${tx.pointsDelta}` : tx.pointsDelta} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
