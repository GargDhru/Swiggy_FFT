import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Users } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { GroupOrderCard } from '../components/groups/GroupOrderCard';
import { AppShell } from '../components/layout/AppShell';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { DEMO_CAMPUSES, DEMO_RESTAURANTS } from '../data/mockData';

const createGroupSchema = z.object({
  name: z.string().min(3, 'Enter a group name (e.g. Hostel Block B Dinner)'),
  campusId: z.string().min(1),
  restaurantId: z.string().min(1),
  fulfillmentMode: z.enum(['pickup', 'delivery']),
  pickupLocationName: z.string().optional(),
  deadlineLabel: z.string().min(2, 'Set a deadline'),
});

type CreateGroupValues = z.infer<typeof createGroupSchema>;

interface GroupOrdersProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function GroupOrders({ onOpenAuth }: GroupOrdersProps) {
  const { groups, profile, createGroupOrder } = useApp();
  const [createOpen, setCreateOpen] = useState(false);
  const navigate = useNavigate();

  const form = useForm<CreateGroupValues>({
    resolver: zodResolver(createGroupSchema),
    defaultValues: {
      name: 'Library Evening Chai & Rolls',
      campusId: profile.campusId,
      restaurantId: DEMO_RESTAURANTS[1].id,
      fulfillmentMode: 'pickup',
      pickupLocationName: DEMO_CAMPUSES[0].pickupLocations[0].name,
      deadlineLabel: 'Today, 9:00 PM',
    },
  });

  const selectedCampusId = form.watch('campusId');
  const selectedMode = form.watch('fulfillmentMode');
  const selectedCampus =
    DEMO_CAMPUSES.find((c) => c.id === selectedCampusId) ?? DEMO_CAMPUSES[0];

  const onSubmit = (values: CreateGroupValues) => {
    const rest =
      DEMO_RESTAURANTS.find((r) => r.id === values.restaurantId) ?? DEMO_RESTAURANTS[0];
    const created = createGroupOrder({
      name: values.name,
      campusId: values.campusId,
      restaurantId: rest.id,
      restaurantName: rest.name,
      fulfillmentMode: values.fulfillmentMode,
      pickupLocationName: values.pickupLocationName,
      deadlineLabel: values.deadlineLabel,
    });
    setCreateOpen(false);
    navigate(`/groups/${created.id}`);
  };

  return (
    <AppShell
      title="Group Orders"
      subtitle="Create a Campus Circle, invite friends, and split bills automatically."
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
          <div>
            <h2 className="text-base font-bold text-[#171717]">
              Order Together, Save Together
            </h2>
            <p className="mt-1 text-xs text-[#737373]">
              Combine 3+ student orders into one basket to unlock group discounts and zero-fee
              campus pickup.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FC8019] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E56D0A]"
          >
            <Plus className="h-4 w-4" />
            Create Group Order
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group) => (
            <GroupOrderCard key={group.id} group={group} />
          ))}
        </div>
      </div>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Group Order"
        subtitle="Set up a shared Campus Circle and generate a simulated invite link."
      >
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">
              Group Name
            </label>
            <input
              type="text"
              {...form.register('name')}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FC8019]"
            />
            {form.formState.errors.name && (
              <p className="mt-1 text-xs text-red-600">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Restaurant
              </label>
              <select
                {...form.register('restaurantId')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FC8019]"
              >
                {DEMO_RESTAURANTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">Campus</label>
              <select
                {...form.register('campusId')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FC8019]"
              >
                {DEMO_CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Fulfillment Option
              </label>
              <select
                {...form.register('fulfillmentMode')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FC8019]"
              >
                <option value="pickup">Campus Pickup (Zero Delivery Fee)</option>
                <option value="delivery">Hostel Gate Delivery</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Order Deadline
              </label>
              <input
                type="text"
                {...form.register('deadlineLabel')}
                placeholder="Today, 9:00 PM"
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FC8019]"
              />
            </div>
          </div>

          {selectedMode === 'pickup' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Campus Pickup Bay (Demo Location)
              </label>
              <select
                {...form.register('pickupLocationName')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FC8019]"
              >
                {selectedCampus.pickupLocations.map((loc) => (
                  <option key={loc.id} value={loc.name}>
                    {loc.name} ({loc.landmark})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FC8019] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#E56D0A]"
          >
            <Users className="h-4 w-4" />
            Create Circle & Generate Invite Link
          </button>
        </form>
      </Modal>
    </AppShell>
  );
}
