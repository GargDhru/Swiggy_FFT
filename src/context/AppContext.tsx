import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEMO_CAMPUSES, DEMO_OFFERS, DEMO_REWARDS, DEMO_STUDENT_PROFILE } from '../data/mockData';
import { INITIAL_CART, storageService } from '../services/storageService';
import type {
  Cart,
  GroupMemberItem,
  GroupOrder,
  MenuItem,
  Order,
  PickupStatus,
  SplitMode,
  StudentProfile,
  Transaction,
  User,
} from '../types';
import { calculateGroupBill } from '../utils/billSplit';
import { generateInviteLink, generateShortId, getInitials } from '../utils/format';

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextValue {
  user: User | null;
  profile: StudentProfile;
  cart: Cart;
  groups: GroupOrder[];
  orders: Order[];
  redeemedRewardIds: string[];
  transactions: Transaction[];
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  loginAsDemoStudent: () => void;
  signInWithEmail: (email: string, name?: string) => void;
  signUpWithEmail: (data: { name: string; email: string; campusId: string; hostelOrBlock: string }) => void;
  logout: () => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  addToCart: (item: MenuItem, restaurantId: string, restaurantName: string) => void;
  updateCartQuantity: (menuItemId: string, quantity: number) => void;
  removeFromCart: (menuItemId: string) => void;
  clearCart: () => void;
  applyOffer: (offerId: string | null) => void;
  setFulfillmentMode: (mode: 'pickup' | 'delivery') => void;
  checkoutCart: (pickupLocation?: string, pickupSlot?: string) => Order | null;
  createGroupOrder: (input: {
    name: string;
    campusId: string;
    restaurantId: string;
    restaurantName: string;
    fulfillmentMode: 'pickup' | 'delivery';
    pickupLocationName?: string;
    deadlineLabel: string;
  }) => GroupOrder;
  joinGroupAsSimulatedFriend: (groupId: string, friendName: string) => void;
  addItemToGroupMember: (groupId: string, memberId: string, item: MenuItem) => void;
  removeItemFromGroupMember: (groupId: string, memberId: string, menuItemId: string) => void;
  toggleMemberCompleted: (groupId: string, memberId: string) => void;
  setGroupSplitMode: (groupId: string, mode: SplitMode) => void;
  completeGroupOrder: (groupId: string) => Order | null;
  advanceOrderPickupStatus: (orderId: string) => void;
  updateOrderPickupDetails: (orderId: string, pickupLocation: string, pickupSlot: string) => void;
  redeemReward: (rewardId: string) => boolean;
  resetDemoWorkspace: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const FRIEND_COLORS = ['#16A34A', '#2563EB', '#9333EA', '#0D9488', '#DB2777', '#EA580C'];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => storageService.getUser());
  const [profile, setProfile] = useState<StudentProfile>(() => storageService.getProfile());
  const [cart, setCart] = useState<Cart>(() => storageService.getCart());
  const [groups, setGroups] = useState<GroupOrder[]>(() => storageService.getGroups());
  const [orders, setOrders] = useState<Order[]>(() => storageService.getOrders());
  const [redeemedRewardIds, setRedeemedRewardIds] = useState<string[]>(() =>
    storageService.getRedeemedRewardIds(),
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    storageService.getTransactions(),
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    storageService.setUser(user);
  }, [user]);

  useEffect(() => {
    storageService.setProfile(profile);
  }, [profile]);

  useEffect(() => {
    storageService.setCart(cart);
  }, [cart]);

  useEffect(() => {
    storageService.setGroups(groups);
  }, [groups]);

  useEffect(() => {
    storageService.setOrders(orders);
  }, [orders]);

  useEffect(() => {
    storageService.setRedeemedRewardIds(redeemedRewardIds);
  }, [redeemedRewardIds]);

  useEffect(() => {
    storageService.setTransactions(transactions);
  }, [transactions]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast],
  );

  const loginAsDemoStudent = useCallback(() => {
    const demoUser: User = {
      id: DEMO_STUDENT_PROFILE.userId,
      name: DEMO_STUDENT_PROFILE.name,
      email: DEMO_STUDENT_PROFILE.email,
      isDemo: true,
    };
    setUser(demoUser);
    setProfile(DEMO_STUDENT_PROFILE);
    showToast('Signed in as Demo Student (Aarav Sharma)');
  }, [showToast]);

  const signInWithEmail = useCallback(
    (email: string, name?: string) => {
      const displayName = name?.trim() || email.split('@')[0].replace(/[._]/g, ' ');
      const formattedName = displayName
        .split(' ')
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(' ');
      setUser({
        id: `student-${Date.now()}`,
        name: formattedName,
        email,
        isDemo: true,
      });
      setProfile((prev) => ({
        ...prev,
        name: formattedName,
        email,
      }));
      showToast(`Welcome back, ${formattedName}`);
    },
    [showToast],
  );

  const signUpWithEmail = useCallback(
    (data: { name: string; email: string; campusId: string; hostelOrBlock: string }) => {
      const campus = DEMO_CAMPUSES.find((c) => c.id === data.campusId) ?? DEMO_CAMPUSES[0];
      const newUser: User = {
        id: `student-${Date.now()}`,
        name: data.name,
        email: data.email,
        isDemo: true,
      };
      setUser(newUser);
      setProfile({
        userId: newUser.id,
        name: data.name,
        email: data.email,
        campusId: campus.id,
        campusName: campus.name,
        hostelOrBlock: data.hostelOrBlock,
        graduationYear: 2027,
        dietaryPreference: 'all',
        rewardPoints: 100,
        totalSavings: 0,
        totalOrders: 0,
        verifiedCampus: true,
      });
      showToast(`Campus Circle account created for ${campus.shortName}`);
    },
    [showToast],
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out of demo session', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (updates: Partial<StudentProfile>) => {
      setProfile((prev) => {
        const campus = updates.campusId
          ? DEMO_CAMPUSES.find((c) => c.id === updates.campusId)
          : undefined;
        return {
          ...prev,
          ...updates,
          campusName: campus ? campus.name : updates.campusName ?? prev.campusName,
        };
      });
      showToast('Profile preferences updated');
    },
    [showToast],
  );

  const addToCart = useCallback(
    (item: MenuItem, restaurantId: string, restaurantName: string) => {
      setCart((prev) => {
        // If switching restaurants, replace cart cleanly with notification
        if (prev.restaurantId && prev.restaurantId !== restaurantId && prev.items.length > 0) {
          return {
            restaurantId,
            restaurantName,
            items: [{ menuItem: item, restaurantId, restaurantName, quantity: 1 }],
            appliedOfferId: null,
            fulfillmentMode: prev.fulfillmentMode,
          };
        }
        const existing = prev.items.find((ci) => ci.menuItem.id === item.id);
        if (existing) {
          return {
            ...prev,
            restaurantId,
            restaurantName,
            items: prev.items.map((ci) =>
              ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci,
            ),
          };
        }
        return {
          ...prev,
          restaurantId,
          restaurantName,
          items: [...prev.items, { menuItem: item, restaurantId, restaurantName, quantity: 1 }],
        };
      });
      showToast(`Added ${item.name} to cart`);
    },
    [showToast],
  );

  const updateCartQuantity = useCallback((menuItemId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        const remaining = prev.items.filter((ci) => ci.menuItem.id !== menuItemId);
        return {
          ...prev,
          restaurantId: remaining.length > 0 ? prev.restaurantId : null,
          restaurantName: remaining.length > 0 ? prev.restaurantName : null,
          items: remaining,
        };
      }
      return {
        ...prev,
        items: prev.items.map((ci) =>
          ci.menuItem.id === menuItemId ? { ...ci, quantity } : ci,
        ),
      };
    });
  }, []);

  const removeFromCart = useCallback((menuItemId: string) => {
    setCart((prev) => {
      const remaining = prev.items.filter((ci) => ci.menuItem.id !== menuItemId);
      return {
        ...prev,
        restaurantId: remaining.length > 0 ? prev.restaurantId : null,
        restaurantName: remaining.length > 0 ? prev.restaurantName : null,
        items: remaining,
      };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart(INITIAL_CART);
  }, []);

  const applyOffer = useCallback(
    (offerId: string | null) => {
      setCart((prev) => ({ ...prev, appliedOfferId: offerId }));
      if (offerId) {
        const offer = DEMO_OFFERS.find((o) => o.id === offerId);
        if (offer) showToast(`Applied ${offer.code} (demo offer)`);
      } else {
        showToast('Offer removed', 'info');
      }
    },
    [showToast],
  );

  const setFulfillmentMode = useCallback((mode: 'pickup' | 'delivery') => {
    setCart((prev) => ({ ...prev, fulfillmentMode: mode }));
  }, []);

  const checkoutCart = useCallback(
    (pickupLocation?: string, pickupSlot?: string): Order | null => {
      if (cart.items.length === 0 || !cart.restaurantId || !cart.restaurantName) return null;

      const subtotal = cart.items.reduce(
        (sum, ci) => sum + ci.menuItem.price * ci.quantity,
        0,
      );
      const baseFees = cart.fulfillmentMode === 'pickup' ? 5 : 29;
      let discount = 0;

      const offer = DEMO_OFFERS.find((o) => o.id === cart.appliedOfferId);
      if (offer && subtotal >= offer.minOrderValue) {
        if (offer.discountType === 'flat') discount = offer.discountValue;
        else if (offer.discountType === 'percent') {
          discount = Math.min(
            Math.round((subtotal * offer.discountValue) / 100),
            offer.maxDiscount ?? 999,
          );
        } else if (offer.discountType === 'free_pickup') {
          discount = baseFees;
        }
      } else if (subtotal >= 99) {
        discount = 20; // Default student saver
      }

      const total = Math.max(0, subtotal + baseFees - discount);
      const newOrder: Order = {
        id: generateShortId('ORD'),
        restaurantId: cart.restaurantId,
        restaurantName: cart.restaurantName,
        campusId: profile.campusId,
        campusName: profile.campusName,
        items: cart.items.map((ci) => ({
          menuItemId: ci.menuItem.id,
          name: ci.menuItem.name,
          quantity: ci.quantity,
          unitPrice: ci.menuItem.price,
          isVeg: ci.menuItem.isVeg,
        })),
        isGroupOrder: false,
        fulfillmentMode: cart.fulfillmentMode,
        pickupLocation:
          cart.fulfillmentMode === 'pickup'
            ? pickupLocation || 'Main Gate Pickup Bay'
            : profile.hostelOrBlock,
        pickupSlot: pickupSlot || 'Next Available (15 mins)',
        pickupStatus: 'placed',
        subtotal,
        discount,
        fees: baseFees,
        total,
        estimatedMins: 16,
        createdAt: new Date().toISOString(),
        pickupCode: `CC-${Math.floor(100 + Math.random() * 899)}`,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setProfile((prev) => ({
        ...prev,
        totalOrders: prev.totalOrders + 1,
        totalSavings: prev.totalSavings + discount,
        rewardPoints: prev.rewardPoints + 25,
      }));
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          title: `Order ${newOrder.id} (${newOrder.restaurantName})`,
          pointsDelta: 25,
          dateLabel: 'Just now',
          type: 'earned',
        },
        ...prev,
      ]);
      setCart(INITIAL_CART);
      showToast(`Simulated order ${newOrder.id} placed!`);
      return newOrder;
    },
    [cart, profile.campusId, profile.campusName, profile.hostelOrBlock, showToast],
  );

  const createGroupOrder = useCallback(
    (input: {
      name: string;
      campusId: string;
      restaurantId: string;
      restaurantName: string;
      fulfillmentMode: 'pickup' | 'delivery';
      pickupLocationName?: string;
      deadlineLabel: string;
    }): GroupOrder => {
      const campus = DEMO_CAMPUSES.find((c) => c.id === input.campusId) ?? DEMO_CAMPUSES[0];
      const inviteCode = generateShortId('CIR');
      const newGroup: GroupOrder = {
        id: generateShortId('GRP'),
        name: input.name,
        campusId: campus.id,
        campusName: campus.name,
        restaurantId: input.restaurantId,
        restaurantName: input.restaurantName,
        fulfillmentMode: input.fulfillmentMode,
        pickupLocationName:
          input.fulfillmentMode === 'pickup'
            ? input.pickupLocationName || campus.pickupLocations[0]?.name
            : profile.hostelOrBlock,
        deadlineLabel: input.deadlineLabel,
        inviteCode,
        inviteLink: generateInviteLink(inviteCode),
        status: 'open',
        splitMode: 'by_items',
        discountAmount: 80,
        deliveryFee: input.fulfillmentMode === 'pickup' ? 0 : 25,
        packagingFee: 20,
        createdAt: new Date().toISOString(),
        members: [
          {
            id: profile.userId,
            name: `${profile.name} (You)`,
            initials: getInitials(profile.name),
            color: '#FC8019',
            isHost: true,
            hasCompleted: false,
            items: [],
          },
        ],
      };

      setGroups((prev) => [newGroup, ...prev]);
      showToast(`Group "${newGroup.name}" created!`);
      return newGroup;
    },
    [profile.hostelOrBlock, profile.name, profile.userId, showToast],
  );

  const joinGroupAsSimulatedFriend = useCallback(
    (groupId: string, friendName: string) => {
      const trimmed = friendName.trim();
      if (!trimmed) return;
      setGroups((prev) =>
        prev.map((g) => {
          if (g.id !== groupId) return g;
          const color = FRIEND_COLORS[g.members.length % FRIEND_COLORS.length];
          return {
            ...g,
            members: [
              ...g.members,
              {
                id: `friend-${Date.now()}`,
                name: trimmed,
                initials: getInitials(trimmed),
                color,
                isHost: false,
                hasCompleted: false,
                items: [],
              },
            ],
          };
        }),
      );
      showToast(`${trimmed} joined the group order`);
    },
    [showToast],
  );

  const addItemToGroupMember = useCallback(
    (groupId: string, memberId: string, item: MenuItem) => {
      setGroups((prev) =>
        prev.map((g) => {
          if (g.id !== groupId) return g;
          return {
            ...g,
            members: g.members.map((m) => {
              if (m.id !== memberId) return m;
              const existing = m.items.find((i) => i.menuItemId === item.id);
              let updatedItems: GroupMemberItem[];
              if (existing) {
                updatedItems = m.items.map((i) =>
                  i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i,
                );
              } else {
                updatedItems = [
                  ...m.items,
                  {
                    menuItemId: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1,
                    isVeg: item.isVeg,
                  },
                ];
              }
              return { ...m, items: updatedItems, hasCompleted: true };
            }),
          };
        }),
      );
    },
    [],
  );

  const removeItemFromGroupMember = useCallback(
    (groupId: string, memberId: string, menuItemId: string) => {
      setGroups((prev) =>
        prev.map((g) => {
          if (g.id !== groupId) return g;
          return {
            ...g,
            members: g.members.map((m) => {
              if (m.id !== memberId) return m;
              const updatedItems = m.items
                .map((i) =>
                  i.menuItemId === menuItemId ? { ...i, quantity: i.quantity - 1 } : i,
                )
                .filter((i) => i.quantity > 0);
              return { ...m, items: updatedItems };
            }),
          };
        }),
      );
    },
    [],
  );

  const toggleMemberCompleted = useCallback((groupId: string, memberId: string) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        return {
          ...g,
          members: g.members.map((m) =>
            m.id === memberId ? { ...m, hasCompleted: !m.hasCompleted } : m,
          ),
        };
      }),
    );
  }, []);

  const setGroupSplitMode = useCallback((groupId: string, mode: SplitMode) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, splitMode: mode } : g)),
    );
  }, []);

  const completeGroupOrder = useCallback(
    (groupId: string): Order | null => {
      const target = groups.find((g) => g.id === groupId);
      if (!target) return null;

      const summary = calculateGroupBill(target);
      if (summary.groupSubtotal === 0) {
        showToast('Add at least one item before completing the group order', 'error');
        return null;
      }

      const aggregatedItems = target.members.flatMap((m) =>
        m.items.map((i) => ({
          menuItemId: i.menuItemId,
          name: `${i.name} (${m.name.split(' ')[0]})`,
          quantity: i.quantity,
          unitPrice: i.price,
          isVeg: i.isVeg,
        })),
      );

      const newOrder: Order = {
        id: generateShortId('ORD'),
        restaurantId: target.restaurantId,
        restaurantName: target.restaurantName,
        campusId: target.campusId,
        campusName: target.campusName,
        items: aggregatedItems,
        isGroupOrder: true,
        groupName: target.name,
        groupMemberCount: target.members.length,
        fulfillmentMode: target.fulfillmentMode,
        pickupLocation: target.pickupLocationName || 'Main Gate Pickup Bay',
        pickupSlot: target.deadlineLabel,
        pickupStatus: 'placed',
        subtotal: summary.groupSubtotal,
        discount: summary.totalDiscount,
        fees: summary.totalFees,
        total: summary.finalGroupTotal,
        estimatedMins: 18,
        createdAt: new Date().toISOString(),
        pickupCode: `CC-${Math.floor(100 + Math.random() * 899)}`,
      };

      setGroups((prev) =>
        prev.map((g) => (g.id === groupId ? { ...g, status: 'placed' } : g)),
      );
      setOrders((prev) => [newOrder, ...prev]);
      setProfile((prev) => ({
        ...prev,
        totalOrders: prev.totalOrders + 1,
        totalSavings: prev.totalSavings + summary.totalDiscount,
        rewardPoints: prev.rewardPoints + 50,
      }));
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          title: `Group Order: ${target.name}`,
          pointsDelta: 50,
          dateLabel: 'Just now',
          type: 'earned',
        },
        ...prev,
      ]);
      showToast(`Group order ${newOrder.id} placed! +50 Circle Points`);
      return newOrder;
    },
    [groups, showToast],
  );

  const advanceOrderPickupStatus = useCallback(
    (orderId: string) => {
      const sequence: PickupStatus[] = ['placed', 'preparing', 'ready', 'collected'];
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          const idx = sequence.indexOf(o.pickupStatus);
          const next = sequence[Math.min(idx + 1, sequence.length - 1)];
          return {
            ...o,
            pickupStatus: next,
            estimatedMins: next === 'ready' || next === 'collected' ? 0 : 8,
          };
        }),
      );
      showToast('Simulated order status updated', 'info');
    },
    [showToast],
  );

  const updateOrderPickupDetails = useCallback(
    (orderId: string, pickupLocation: string, pickupSlot: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, pickupLocation, pickupSlot } : o,
        ),
      );
      showToast(`Pickup updated to ${pickupLocation} (${pickupSlot})`);
    },
    [showToast],
  );

  const redeemReward = useCallback(
    (rewardId: string): boolean => {
      const reward = DEMO_REWARDS.find((r) => r.id === rewardId);
      if (!reward) return false;
      if (redeemedRewardIds.includes(rewardId)) {
        showToast('Reward already redeemed in this demo session', 'info');
        return false;
      }
      if (profile.rewardPoints < reward.pointsCost) {
        showToast('Not enough Circle Points yet', 'error');
        return false;
      }

      setProfile((prev) => ({
        ...prev,
        rewardPoints: prev.rewardPoints - reward.pointsCost,
      }));
      setRedeemedRewardIds((prev) => [...prev, rewardId]);
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          title: `Redeemed: ${reward.title}`,
          pointsDelta: -reward.pointsCost,
          dateLabel: 'Just now',
          type: 'redeemed',
        },
        ...prev,
      ]);
      showToast(`Redeemed "${reward.title}" (simulated reward)`);
      return true;
    },
    [profile.rewardPoints, redeemedRewardIds, showToast],
  );

  const resetDemoWorkspace = useCallback(() => {
    storageService.resetAllDemoData();
    window.location.reload();
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        profile,
        cart,
        groups,
        orders,
        redeemedRewardIds,
        transactions,
        toasts,
        showToast,
        dismissToast,
        loginAsDemoStudent,
        signInWithEmail,
        signUpWithEmail,
        logout,
        updateProfile,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        applyOffer,
        setFulfillmentMode,
        checkoutCart,
        createGroupOrder,
        joinGroupAsSimulatedFriend,
        addItemToGroupMember,
        removeItemFromGroupMember,
        toggleMemberCompleted,
        setGroupSplitMode,
        completeGroupOrder,
        advanceOrderPickupStatus,
        updateOrderPickupDetails,
        redeemReward,
        resetDemoWorkspace,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
