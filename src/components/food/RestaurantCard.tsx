import { Clock, MapPin, Star, Tag } from 'lucide-react';
import type { Restaurant } from '../../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  isSelected?: boolean;
  onSelect: (restaurant: Restaurant) => void;
  ctaLabel?: string;
}

export function RestaurantCard({
  restaurant,
  isSelected = false,
  onSelect,
  ctaLabel = 'View Menu',
}: RestaurantCardProps) {
  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md ${
        isSelected ? 'border-[#FC8019] ring-2 ring-[#FC8019]/20' : 'border-neutral-200'
      }`}
    >
      <div className="relative h-44 overflow-hidden bg-neutral-100">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#171717]">
            <Tag className="h-3 w-3 text-[#FC8019]" />
            {restaurant.studentOfferText}
          </span>
        </div>
        {restaurant.isPureVeg && (
          <span className="absolute right-3 top-3 rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            Pure Veg
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-bold text-[#171717]">{restaurant.name}</h3>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#16A34A]/10 px-2 py-0.5 text-xs font-bold text-[#16A34A]">
              <Star className="h-3.5 w-3.5 fill-current" />
              {restaurant.rating}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#737373]">{restaurant.cuisine.join(' • ')}</p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#737373]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {restaurant.pickupTimeMins}m pickup / {restaurant.deliveryTimeMins}m delivery
            </span>
            <span className="font-semibold text-[#171717]">₹{restaurant.priceForOne} for one</span>
          </div>
          {restaurant.supportsCampusPickup && (
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
              <MapPin className="h-3 w-3" /> Campus Pickup Available
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(restaurant)}
          className="mt-4 w-full rounded-xl bg-[#171717] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#FC8019]"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
