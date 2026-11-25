import {
  CheckCircle2,
  Filter,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FoodCard } from '../components/food/FoodCard';
import { RestaurantCard } from '../components/food/RestaurantCard';
import { AppShell } from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { DEMO_CAMPUSES, DEMO_OFFERS, DEMO_RESTAURANTS } from '../data/mockData';
import type { Restaurant } from '../types';
import { formatINR } from '../utils/format';

interface ExploreFoodProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

type BudgetFilter = 'all' | 'under_99' | 'under_149' | 'under_199' | 'premium';
type SortOption = 'popular' | 'price_asc' | 'price_desc';

export function ExploreFood({ onOpenAuth }: ExploreFoodProps) {
  const [searchParams] = useSearchParams();
  const initialRestId = searchParams.get('restaurant');
  const navigate = useNavigate();

  const {
    profile,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyOffer,
    setFulfillmentMode,
    checkoutCart,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [budget, setBudget] = useState<BudgetFilter>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [vegOnly, setVegOnly] = useState(false);
  const [fulfillmentFilter, setFulfillmentFilter] = useState<'all' | 'pickup'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [activeRestaurantId, setActiveRestaurantId] = useState<string | null>(initialRestId);

  const currentCampus =
    DEMO_CAMPUSES.find((c) => c.id === profile.campusId) ?? DEMO_CAMPUSES[0];
  const [pickupLocation, setPickupLocation] = useState(
    currentCampus.pickupLocations[0]?.name ?? 'Main Gate Pickup Bay',
  );

  const categories = ['All', 'Thalis', 'Rolls', 'South Indian', 'Biryani', 'Pizza', 'Burgers', 'Sandwiches'];

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DEMO_RESTAURANTS.filter((rest) => {
      if (vegOnly && !rest.isPureVeg) {
        // Still allow if it has veg menu items, unless pure veg needed
        const hasVegItem = rest.menu.some((m) => m.isVeg);
        if (!hasVegItem) return false;
      }
      if (rest.rating < minRating) return false;
      if (fulfillmentFilter === 'pickup' && !rest.supportsCampusPickup) return false;

      if (budget === 'under_99' && !rest.menu.some((m) => m.price <= 99)) return false;
      if (budget === 'under_149' && !rest.menu.some((m) => m.price <= 149)) return false;
      if (budget === 'under_199' && !rest.menu.some((m) => m.price <= 199)) return false;

      if (selectedCategory !== 'All') {
        const matchesCat =
          rest.cuisine.some((c) => c.toLowerCase().includes(selectedCategory.toLowerCase())) ||
          rest.menu.some((m) => m.category.toLowerCase().includes(selectedCategory.toLowerCase()));
        if (!matchesCat) return false;
      }

      if (q) {
        const matchesQuery =
          rest.name.toLowerCase().includes(q) ||
          rest.cuisine.some((c) => c.toLowerCase().includes(q)) ||
          rest.menu.some((m) => m.name.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.priceForOne - b.priceForOne;
      if (sortBy === 'price_desc') return b.priceForOne - a.priceForOne;
      return b.rating - a.rating;
    });
  }, [budget, fulfillmentFilter, minRating, query, selectedCategory, sortBy, vegOnly]);

  const activeRestaurant: Restaurant | undefined = useMemo(() => {
    if (activeRestaurantId) {
      return DEMO_RESTAURANTS.find((r) => r.id === activeRestaurantId);
    }
    return filteredRestaurants[0];
  }, [activeRestaurantId, filteredRestaurants]);

  const visibleMenuItems = useMemo(() => {
    if (!activeRestaurant) return [];
    const q = query.trim().toLowerCase();
    return activeRestaurant.menu.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (budget === 'under_99' && item.price > 99) return false;
      if (budget === 'under_149' && item.price > 149) return false;
      if (budget === 'under_199' && item.price > 199) return false;
      if (budget === 'premium' && item.price < 140) return false;
      if (
        selectedCategory !== 'All' &&
        !item.category.toLowerCase().includes(selectedCategory.toLowerCase())
      ) {
        // Show all items of the restaurant if restaurant matched by cuisine
        return true;
      }
      if (q && activeRestaurant.menu.some((m) => m.name.toLowerCase().includes(q))) {
        return item.name.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeRestaurant, budget, query, selectedCategory, vegOnly]);

  // Cart calculations
  const subtotal = cart.items.reduce((sum, ci) => sum + ci.menuItem.price * ci.quantity, 0);
  const fees = cart.items.length === 0 ? 0 : cart.fulfillmentMode === 'pickup' ? 5 : 29;
  const appliedOffer = DEMO_OFFERS.find((o) => o.id === cart.appliedOfferId);
  let discount = 0;
  if (cart.items.length > 0) {
    if (appliedOffer && subtotal >= appliedOffer.minOrderValue) {
      if (appliedOffer.discountType === 'flat') discount = appliedOffer.discountValue;
      else if (appliedOffer.discountType === 'percent') {
        discount = Math.min(
          Math.round((subtotal * appliedOffer.discountValue) / 100),
          appliedOffer.maxDiscount ?? 999,
        );
      } else if (appliedOffer.discountType === 'free_pickup') {
        discount = fees;
      }
    } else if (subtotal >= 99) {
      discount = 20;
    }
  }
  const finalTotal = Math.max(0, subtotal + fees - discount);

  const handleCheckout = () => {
    const order = checkoutCart(pickupLocation, 'Next Available (15 mins)');
    if (order) {
      navigate('/tracking');
    }
  };

  return (
    <AppShell
      title="Explore Campus Food"
      subtitle="Discover affordable student meals and add items to your instant cart."
      onOpenAuth={onOpenAuth}
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Search, Filters, Restaurants & Menu */}
        <div className="space-y-6 xl:col-span-8">
          {/* Search & Filter Bar */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xs space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Veg Thali, Paneer Roll, Biryani, or restaurant..."
                  className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#FC8019] focus:bg-white"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#171717] outline-none"
                aria-label="Sort restaurants"
              >
                <option value="popular">Sort: Popularity</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#171717] text-white'
                      : 'bg-[#F7F7F5] text-[#737373] hover:bg-neutral-200 hover:text-[#171717]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Budget, Veg, Rating, Pickup filters */}
            <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#737373]">
                <Filter className="h-3.5 w-3.5" /> Filters:
              </span>

              {(
                [
                  ['all', 'All Budgets'],
                  ['under_99', 'Under ₹99'],
                  ['under_149', 'Under ₹149'],
                  ['under_199', 'Under ₹199'],
                  ['premium', 'Premium'],
                ] as [BudgetFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBudget(key)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    budget === key
                      ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#C25700]'
                      : 'border-neutral-200 bg-white text-[#737373] hover:border-neutral-300'
                  }`}
                >
                  {label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  vegOnly
                    ? 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]'
                    : 'border-neutral-200 bg-white text-[#737373]'
                }`}
              >
                Veg Only
              </button>

              <button
                type="button"
                onClick={() => setMinRating((r) => (r === 4.5 ? 0 : 4.5))}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  minRating === 4.5
                    ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#C25700]'
                    : 'border-neutral-200 bg-white text-[#737373]'
                }`}
              >
                Rating 4.5+
              </button>

              <button
                type="button"
                onClick={() =>
                  setFulfillmentFilter((f) => (f === 'pickup' ? 'all' : 'pickup'))
                }
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  fulfillmentFilter === 'pickup'
                    ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#C25700]'
                    : 'border-neutral-200 bg-white text-[#737373]'
                }`}
              >
                Campus Pickup
              </button>
            </div>
          </div>

          {/* Restaurant Grid */}
          {filteredRestaurants.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center">
              <p className="text-sm font-semibold text-[#171717]">
                No sample restaurants match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                  setBudget('all');
                  setVegOnly(false);
                  setMinRating(0);
                }}
                className="mt-3 rounded-xl bg-[#FC8019] px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredRestaurants.map((rest) => (
                <RestaurantCard
                  key={rest.id}
                  restaurant={rest}
                  isSelected={activeRestaurant?.id === rest.id}
                  ctaLabel={
                    activeRestaurant?.id === rest.id ? 'Viewing Menu' : 'View Menu & Add'
                  }
                  onSelect={(r) => setActiveRestaurantId(r.id)}
                />
              ))}
            </div>
          )}

          {/* Selected Restaurant Menu */}
          {activeRestaurant && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-[#171717]">
                    {activeRestaurant.name} — Menu
                  </h2>
                  <p className="text-xs text-[#737373]">
                    {activeRestaurant.studentOfferText} • {activeRestaurant.pickupTimeMins} mins
                    campus pickup
                  </p>
                </div>
                <span className="rounded-full bg-[#16A34A]/10 px-3 py-1 text-xs font-semibold text-[#16A34A]">
                  {visibleMenuItems.length} items shown
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {visibleMenuItems.map((item) => {
                  const inCart = cart.items.find((ci) => ci.menuItem.id === item.id);
                  return (
                    <FoodCard
                      key={item.id}
                      item={item}
                      restaurantName={activeRestaurant.name}
                      quantityInCart={inCart?.quantity ?? 0}
                      onAdd={() =>
                        addToCart(item, activeRestaurant.id, activeRestaurant.name)
                      }
                      onDecrease={() =>
                        updateCartQuantity(item.id, (inCart?.quantity ?? 1) - 1)
                      }
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Sticky Cart & Simulated Checkout */}
        <div className="xl:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#FC8019]" />
                <h2 className="text-base font-bold text-[#171717]">Your Cart</h2>
              </div>
              {cart.items.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#737373] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear
                </button>
              )}
            </div>

            {cart.items.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm font-semibold text-[#171717]">Your cart is empty</p>
                <p className="mt-1 text-xs text-[#737373]">
                  Add meals from any campus restaurant to calculate instant student savings.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <p className="text-xs font-semibold text-[#FC8019]">{cart.restaurantName}</p>

                {/* Fulfillment toggle */}
                <div className="grid grid-cols-2 rounded-xl bg-[#F7F7F5] p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('pickup')}
                    className={`rounded-lg py-2 transition ${
                      cart.fulfillmentMode === 'pickup'
                        ? 'bg-white text-[#171717] shadow-2xs'
                        : 'text-[#737373]'
                    }`}
                  >
                    Campus Pickup (₹5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('delivery')}
                    className={`rounded-lg py-2 transition ${
                      cart.fulfillmentMode === 'delivery'
                        ? 'bg-white text-[#171717] shadow-2xs'
                        : 'text-[#737373]'
                    }`}
                  >
                    Hostel Delivery (₹29)
                  </button>
                </div>

                {cart.fulfillmentMode === 'pickup' && (
                  <div>
                    <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-[#737373]">
                      <MapPin className="h-3 w-3 text-[#FC8019]" /> Pickup Location (Demo)
                    </label>
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-2 text-xs font-medium text-[#171717] outline-none"
                    >
                      {currentCampus.pickupLocations.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Items list */}
                <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                  {cart.items.map((ci) => (
                    <div
                      key={ci.menuItem.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#F7F7F5] p-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#171717]">
                          {ci.menuItem.name}
                        </p>
                        <p className="text-[11px] text-[#737373]">
                          {formatINR(ci.menuItem.price)} each
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(ci.menuItem.id, ci.quantity - 1)
                          }
                          className="rounded-md bg-white p-1 text-[#171717] shadow-2xs"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {ci.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(ci.menuItem.id, ci.quantity + 1)
                          }
                          className="rounded-md bg-white p-1 text-[#171717] shadow-2xs"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(ci.menuItem.id)}
                          className="ml-1 text-[#737373] hover:text-red-600"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Offer selector */}
                <div className="rounded-xl border border-dashed border-[#FC8019]/50 bg-[#FC8019]/5 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C25700]">
                      <Tag className="h-3.5 w-3.5" />
                      {appliedOffer ? `Applied: ${appliedOffer.code}` : 'Apply Student Offer'}
                    </span>
                    <select
                      value={cart.appliedOfferId ?? ''}
                      onChange={(e) => applyOffer(e.target.value || null)}
                      className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-[11px] font-semibold outline-none"
                    >
                      <option value="">Auto Student Saver</option>
                      {DEMO_OFFERS.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.code} (Min ₹{o.minOrderValue})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-1.5 border-t border-neutral-100 pt-3 text-xs">
                  <div className="flex justify-between text-[#737373]">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#737373]">
                    <span>
                      {cart.fulfillmentMode === 'pickup'
                        ? 'Campus Pickup Packaging'
                        : 'Delivery & Handling'}
                    </span>
                    <span>{formatINR(fees)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#16A34A]">
                    <span>Student Discount (Demo)</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                  <div className="flex justify-between border-t border-neutral-100 pt-2 text-sm font-bold text-[#171717]">
                    <span>Total Payable</span>
                    <span>{formatINR(finalTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FC8019] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E56D0A]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Place Simulated Order ({formatINR(finalTotal)})
                </button>
                <p className="text-center text-[11px] text-[#737373]">
                  Simulated prototype checkout — no real payment is processed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
