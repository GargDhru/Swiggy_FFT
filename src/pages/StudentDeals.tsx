import { CheckCircle2, Tag } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { DEMO_OFFERS } from '../data/mockData';

interface StudentDealsProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function StudentDeals({ onOpenAuth }: StudentDealsProps) {
  const { cart, applyOffer } = useApp();
  const [filter, setFilter] = useState<string>('all');
  const navigate = useNavigate();

  const filtered =
    filter === 'all'
      ? DEMO_OFFERS
      : DEMO_OFFERS.filter((o) => o.category === filter);

  const handleApply = (offerId: string) => {
    applyOffer(offerId);
    if (cart.items.length === 0) {
      navigate('/explore');
    }
  };

  return (
    <AppShell
      title="Student Deals & Campus Offers"
      subtitle="Sample promotional offers designed for daily affordability and group orders."
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              ['all', 'All Deals'],
              ['under_99', 'Under ₹99'],
              ['group', 'Group Discounts'],
              ['bundle', 'Meal Bundles'],
              ['pickup', 'Free Pickup'],
              ['weekly', 'Weekly Offers'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === key
                    ? 'bg-[#171717] text-white'
                    : 'bg-white text-[#737373] ring-1 ring-neutral-200 hover:text-[#171717]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <DemoBadge label="Sample / Demo Offers Only" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((offer) => {
            const isApplied = cart.appliedOfferId === offer.id;
            return (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FC8019]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#C25700]">
                      {offer.badge}
                    </span>
                    <span className="rounded-lg border border-dashed border-neutral-300 bg-[#F7F7F5] px-2.5 py-1 text-[11px] font-bold text-[#171717]">
                      {offer.code}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#171717]">{offer.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#737373]">
                    {offer.description}
                  </p>
                  <p className="mt-3 text-[11px] font-medium text-[#737373]">
                    Min order: ₹{offer.minOrderValue} • {offer.validUntilLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleApply(offer.id)}
                  className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    isApplied
                      ? 'bg-[#16A34A]/10 text-[#16A34A]'
                      : 'bg-[#171717] text-white hover:bg-[#FC8019]'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Applied to Cart
                    </>
                  ) : (
                    <>
                      <Tag className="h-3.5 w-3.5" /> Apply Offer
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
