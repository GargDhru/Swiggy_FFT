import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Minus,
  Plus,
  Share2,
  UserPlus,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BillSplitCard } from '../components/checkout/BillSplitCard';
import { AppShell } from '../components/layout/AppShell';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { DEMO_RESTAURANTS } from '../data/mockData';
import type { Order } from '../types';
import { getMemberCompletionCount } from '../utils/billSplit';
import { formatINR } from '../utils/format';

interface GroupOrderDetailsProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function GroupOrderDetails({ onOpenAuth }: GroupOrderDetailsProps) {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const {
    groups,
    showToast,
    joinGroupAsSimulatedFriend,
    addItemToGroupMember,
    removeItemFromGroupMember,
    toggleMemberCompleted,
    setGroupSplitMode,
    completeGroupOrder,
  } = useApp();

  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const restaurant =
    DEMO_RESTAURANTS.find((r) => r.id === group?.restaurantId) ?? DEMO_RESTAURANTS[0];

  const [activeMemberId, setActiveMemberId] = useState<string>(
    group?.members[0]?.id ?? '',
  );
  const [newFriendName, setNewFriendName] = useState('');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!group) {
    return (
      <AppShell title="Group Order Not Found" onOpenAuth={onOpenAuth}>
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold">This group order could not be found.</p>
          <Link
            to="/groups"
            className="mt-4 inline-block rounded-xl bg-[#FC8019] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Group Orders
          </Link>
        </div>
      </AppShell>
    );
  }

  const activeMember =
    group.members.find((m) => m.id === activeMemberId) ?? group.members[0];
  const { completed, total } = getMemberCompletionCount(group.members);

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(group.inviteLink);
      showToast('Simulated invite link copied!');
    } catch {
      showToast(`Invite code: ${group.inviteCode}`, 'info');
    }
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFriendName.trim()) return;
    joinGroupAsSimulatedFriend(group.id, newFriendName);
    setNewFriendName('');
  };

  const handleCompleteOrder = () => {
    const order = completeGroupOrder(group.id);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <AppShell
      title={group.name}
      subtitle={`${group.restaurantName} • ${group.campusName}`}
      onOpenAuth={onOpenAuth}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/groups"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#737373] hover:text-[#171717]"
          >
            <ArrowLeft className="h-4 w-4" /> All Group Orders
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInviteModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-[#171717] shadow-2xs transition hover:border-[#FC8019]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#FC8019]" />
              Invite Friends
            </button>
            <button
              type="button"
              onClick={handleCompleteOrder}
              disabled={group.status === 'placed'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FC8019] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#E56D0A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              {group.status === 'placed' ? 'Order Placed' : 'Complete Group Order'}
            </button>
          </div>
        </div>

        {/* Status & Progress Banner */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#171717]">
                {completed} of {total} friends have completed their orders.
              </p>
              <div className="mt-1 flex flex-wrap gap-4 text-xs text-[#737373]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#FC8019]" />
                  {group.pickupLocationName}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Deadline: {group.deadlineLabel}
                </span>
              </div>
            </div>
            <span className="rounded-full bg-[#16A34A]/10 px-3 py-1 text-xs font-bold text-[#16A34A]">
              Invite Code: {group.inviteCode}
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-[#FC8019] transition-all duration-300"
              style={{ width: `${total > 0 ? Math.round((completed / total) * 100) : 0}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Left: Members & Collaborative Menu Selection */}
          <div className="space-y-6 xl:col-span-7">
            {/* Members strip + Simulate Friend Join */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-[#171717]">
                  Select Member to Edit Items ({group.members.length})
                </h2>
                <form onSubmit={handleAddFriend} className="flex gap-2">
                  <input
                    type="text"
                    value={newFriendName}
                    onChange={(e) => setNewFriendName(e.target.value)}
                    placeholder="Simulate friend name..."
                    className="rounded-xl border border-neutral-200 bg-[#F7F7F5] px-3 py-1.5 text-xs outline-none focus:border-[#FC8019]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-[#171717] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#FC8019]"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Add Friend
                  </button>
                </form>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.members.map((member) => {
                  const isActive = activeMember?.id === member.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setActiveMemberId(member.id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'border-[#FC8019] bg-[#FC8019]/10 text-[#C25700]'
                          : 'border-neutral-200 bg-[#F7F7F5] text-[#171717] hover:border-neutral-300'
                      }`}
                    >
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.initials}
                      </span>
                      <span>{member.name}</span>
                      {member.hasCompleted && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {activeMember && (
                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F7F7F5] px-3.5 py-2.5 text-xs">
                  <span>
                    Ordering as <strong>{activeMember.name}</strong> (
                    {activeMember.items.reduce((s, i) => s + i.quantity, 0)} items)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleMemberCompleted(group.id, activeMember.id)}
                    className="font-semibold text-[#FC8019] hover:underline"
                  >
                    {activeMember.hasCompleted ? 'Mark as Still Choosing' : 'Mark Ready'}
                  </button>
                </div>
              )}
            </div>

            {/* Restaurant Menu to add items for activeMember */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs">
              <h2 className="mb-4 text-base font-bold text-[#171717]">
                {restaurant.name} Menu — Adding for {activeMember?.name}
              </h2>

              <div className="space-y-3">
                {restaurant.menu.map((item) => {
                  const memberItem = activeMember?.items.find(
                    (i) => i.menuItemId === item.id,
                  );
                  const qty = memberItem?.quantity ?? 0;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-[#FFFDF9] p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-14 w-16 rounded-lg object-cover bg-neutral-100"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#171717]">{item.name}</p>
                          <p className="text-xs text-[#737373]">{formatINR(item.price)}</p>
                        </div>
                      </div>

                      {qty > 0 && activeMember ? (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-[#FC8019] bg-[#FC8019]/10 px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              removeItemFromGroupMember(group.id, activeMember.id, item.id)
                            }
                            className="rounded p-1 text-[#C25700] hover:bg-white"
                            aria-label="Remove one"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() =>
                              addItemToGroupMember(group.id, activeMember.id, item)
                            }
                            className="rounded p-1 text-[#C25700] hover:bg-white"
                            aria-label="Add one"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            activeMember &&
                            addItemToGroupMember(group.id, activeMember.id, item)
                          }
                          className="inline-flex items-center gap-1 rounded-xl border border-[#FC8019] bg-white px-3.5 py-1.5 text-xs font-bold text-[#FC8019] transition hover:bg-[#FC8019] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Automatic Bill Splitting */}
          <div className="xl:col-span-5">
            <div className="sticky top-24 space-y-4">
              <BillSplitCard
                group={group}
                onChangeSplitMode={(mode) => setGroupSplitMode(group.id, mode)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invite Friends Modal */}
      <Modal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        title="Invite Friends to Your Circle"
        subtitle="Share this simulated link so friends can join and add their meals."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-[#F7F7F5] p-3">
            <code className="truncate text-xs font-medium text-[#171717]">
              {group.inviteLink}
            </code>
            <button
              type="button"
              onClick={handleCopyInvite}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#171717] px-3 py-1.5 text-xs font-semibold text-white"
            >
              <Copy className="h-3.5 w-3.5" /> Copy
            </button>
          </div>
          <p className="text-xs text-[#737373]">
            In this prototype, you can also use the <strong>Add Friend</strong> field above to
            simulate friends joining live.
          </p>
        </div>
      </Modal>

      {/* Simulated Order Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmedOrder)}
        onClose={() => setConfirmedOrder(null)}
        title="Group Order Confirmed (Simulated)"
        subtitle="Your group order has been placed in demo mode and earned +50 Circle Points."
      >
        {confirmedOrder && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#16A34A]/10 p-4 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#16A34A]" />
              <p className="mt-2 text-sm font-bold text-[#171717]">
                Order ID: {confirmedOrder.id}
              </p>
              <p className="text-xs text-[#737373]">
                Pickup Code: <strong>{confirmedOrder.pickupCode}</strong> •{' '}
                {confirmedOrder.pickupLocation}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  navigate('/tracking');
                }}
                className="flex-1 rounded-xl bg-[#FC8019] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  navigate('/pickup');
                }}
                className="flex-1 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#171717]"
              >
                View Pickup QR
              </button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
