import { Clock, MapPin, QrCode, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { PickupTimeline } from '../components/checkout/PickupTimeline';
import { AppShell } from '../components/layout/AppShell';
import { DemoBadge } from '../components/ui/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { DEMO_CAMPUSES } from '../data/mockData';

interface CampusPickupProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function CampusPickup({ onOpenAuth }: CampusPickupProps) {
  const { profile, orders, advanceOrderPickupStatus, updateOrderPickupDetails } = useApp();
  const [selectedCampusId, setSelectedCampusId] = useState(profile.campusId);

  const campus =
    DEMO_CAMPUSES.find((c) => c.id === selectedCampusId) ?? DEMO_CAMPUSES[0];
  const [selectedLocation, setSelectedLocation] = useState(
    campus.pickupLocations[0]?.name ?? 'Main Gate Pickup Bay',
  );
  const [selectedSlot, setSelectedSlot] = useState(
    campus.pickupLocations[0]?.activeDropSlots[0] ?? '1:00 PM',
  );

  const activeOrder = orders[0];

  const handleApplyPickup = () => {
    if (!activeOrder) return;
    updateOrderPickupDetails(activeOrder.id, selectedLocation, selectedSlot);
  };

  return (
    <AppShell
      title="Smart Campus Pickup"
      subtitle="Configurable demo pickup bays & scheduled drop slots for college campuses."
      onOpenAuth={onOpenAuth}
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Campus & Bay Configurator */}
        <div className="space-y-6 xl:col-span-7">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#171717]">
                Select College & Pickup Bay
              </h2>
              <DemoBadge label="Configurable Demo Locations" />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                College Campus
              </label>
              <select
                value={selectedCampusId}
                onChange={(e) => {
                  const next = DEMO_CAMPUSES.find((c) => c.id === e.target.value);
                  setSelectedCampusId(e.target.value);
                  if (next?.pickupLocations[0]) {
                    setSelectedLocation(next.pickupLocations[0].name);
                    setSelectedSlot(next.pickupLocations[0].activeDropSlots[0] ?? '1:00 PM');
                  }
                }}
                className="w-full rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3.5 py-2.5 text-sm font-medium outline-none focus:border-[#FC8019]"
              >
                {DEMO_CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {campus.pickupLocations.map((loc) => {
                const isSelected = selectedLocation === loc.name;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(loc.name);
                      setSelectedSlot(loc.activeDropSlots[0] ?? '1:00 PM');
                    }}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-[#FC8019] bg-[#FC8019]/10'
                        : 'border-neutral-200 bg-[#F7F7F5] hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#171717]">{loc.name}</span>
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#FC8019]' : 'text-[#737373]'
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-[#737373]">{loc.landmark}</p>
                    <p className="mt-1.5 text-[11px] font-semibold text-[#16A34A]">
                      ~{loc.estimatedWalkMins} min walk • Demo Bay
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
                <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
                Preferred Pickup Slot
              </label>
              <div className="flex flex-wrap gap-2">
                {(
                  campus.pickupLocations.find((l) => l.name === selectedLocation)
                    ?.activeDropSlots ?? ['1:00 PM', '8:00 PM']
                ).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      selectedSlot === slot
                        ? 'border-[#171717] bg-[#171717] text-white'
                        : 'border-neutral-200 bg-white text-[#171717]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {activeOrder && (
              <button
                type="button"
                onClick={handleApplyPickup}
                className="w-full rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#E56D0A]"
              >
                Update Active Order ({activeOrder.id}) to {selectedLocation}
              </button>
            )}
          </div>

          {/* Pickup Status Timeline */}
          {activeOrder && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#171717]">
                    Live Pickup Status — {activeOrder.id}
                  </h3>
                  <p className="text-xs text-[#737373]">
                    {activeOrder.restaurantName} • Prep estimate ~12–16 mins
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => advanceOrderPickupStatus(activeOrder.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#171717] hover:border-[#FC8019]"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-[#FC8019]" />
                  Simulate Next Stage
                </button>
              </div>
              <PickupTimeline status={activeOrder.pickupStatus} />
            </div>
          )}
        </div>

        {/* Right: QR-style Simulated Pickup Confirmation */}
        <div className="xl:col-span-5">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3 py-1 text-xs font-semibold text-[#16A34A]">
              Simulated Pickup Pass
            </span>
            <h3 className="mt-3 text-lg font-bold text-[#171717]">
              {activeOrder ? activeOrder.pickupLocation : selectedLocation}
            </h3>
            <p className="mt-1 text-xs text-[#737373]">
              Slot: {activeOrder?.pickupSlot ?? selectedSlot} •{' '}
              {activeOrder?.restaurantName ?? 'Campus Kitchen'}
            </p>

            {/* Clean SVG QR-style visual */}
            <div className="mx-auto my-6 flex h-44 w-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#FC8019]/50 bg-[#FFFDF9] p-4">
              <QrCode className="h-24 w-24 text-[#171717]" />
              <span className="mt-2 text-xs font-bold tracking-widest text-[#FC8019]">
                {activeOrder?.pickupCode ?? 'CC-409'}
              </span>
            </div>

            <p className="text-xs text-[#737373]">
              Show this simulated QR code at the campus pickup bay to collect your sealed bag.
              This is a prototype demonstration, not a verified Swiggy pickup facility.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
