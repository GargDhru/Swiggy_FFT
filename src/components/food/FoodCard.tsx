import { Minus, Plus } from 'lucide-react';
import type { MenuItem } from '../../types';
import { formatINR } from '../../utils/format';

interface FoodCardProps {
  item: MenuItem;
  restaurantName: string;
  quantityInCart?: number;
  onAdd: () => void;
  onDecrease?: () => void;
}

export function FoodCard({
  item,
  restaurantName,
  quantityInCart = 0,
  onAdd,
  onDecrease,
}: FoodCardProps) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs transition hover:shadow-sm sm:flex-row">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-4 w-4 items-center justify-center rounded-xs border ${
              item.isVeg ? 'border-[#16A34A]' : 'border-red-600'
            }`}
            title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            <span
              className={`h-2 w-2 rounded-full ${item.isVeg ? 'bg-[#16A34A]' : 'bg-red-600'}`}
            />
          </span>
          {item.isBestSeller && (
            <span className="rounded-full bg-[#FC8019]/10 px-2 py-0.5 text-[10px] font-bold uppercase text-[#C25700]">
              Bestseller
            </span>
          )}
          {item.isUnder99 && (
            <span className="rounded-full bg-[#16A34A]/10 px-2 py-0.5 text-[10px] font-bold uppercase text-[#16A34A]">
              Under ₹99
            </span>
          )}
        </div>

        <h4 className="mt-2 text-sm font-bold text-[#171717]">{item.name}</h4>
        <p className="text-[11px] font-medium text-[#737373]">{restaurantName}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#737373]">{item.description}</p>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm font-bold text-[#171717]">{formatINR(item.price)}</span>
          {item.originalPrice && (
            <span className="text-xs text-[#737373] line-through">
              {formatINR(item.originalPrice)}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:justify-center">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-20 w-24 rounded-xl object-cover bg-neutral-100"
          loading="lazy"
        />

        {quantityInCart > 0 && onDecrease ? (
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#FC8019] bg-[#FC8019]/10 px-2 py-1">
            <button
              type="button"
              onClick={onDecrease}
              className="rounded p-1 text-[#C25700] hover:bg-white"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-4 text-center text-xs font-bold text-[#171717]">
              {quantityInCart}
            </span>
            <button
              type="button"
              onClick={onAdd}
              className="rounded p-1 text-[#C25700] hover:bg-white"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1 rounded-xl border border-[#FC8019] bg-white px-4 py-1.5 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        )}
      </div>
    </div>
  );
}
