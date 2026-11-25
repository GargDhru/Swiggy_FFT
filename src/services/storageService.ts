import {
  DEMO_GROUP_ORDERS,
  DEMO_ORDERS,
  DEMO_REWARD_TRANSACTIONS,
  DEMO_STUDENT_PROFILE,
} from '../data/mockData';
import type { Cart, GroupOrder, Order, StudentProfile, Transaction, User } from '../types';

const KEYS = {
  USER: 'scc_user_v1',
  PROFILE: 'scc_profile_v1',
  CART: 'scc_cart_v1',
  GROUPS: 'scc_groups_v1',
  ORDERS: 'scc_orders_v1',
  REDEEMED_REWARDS: 'scc_redeemed_rewards_v1',
  TRANSACTIONS: 'scc_transactions_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export const INITIAL_CART: Cart = {
  restaurantId: null,
  restaurantName: null,
  items: [],
  appliedOfferId: null,
  fulfillmentMode: 'pickup',
};

export const storageService = {
  getUser(): User | null {
    return readJson<User | null>(KEYS.USER, null);
  },
  setUser(user: User | null): void {
    if (!user) {
      localStorage.removeItem(KEYS.USER);
      return;
    }
    writeJson(KEYS.USER, user);
  },

  getProfile(): StudentProfile {
    return readJson<StudentProfile>(KEYS.PROFILE, DEMO_STUDENT_PROFILE);
  },
  setProfile(profile: StudentProfile): void {
    writeJson(KEYS.PROFILE, profile);
  },

  getCart(): Cart {
    return readJson<Cart>(KEYS.CART, INITIAL_CART);
  },
  setCart(cart: Cart): void {
    writeJson(KEYS.CART, cart);
  },

  getGroups(): GroupOrder[] {
    return readJson<GroupOrder[]>(KEYS.GROUPS, DEMO_GROUP_ORDERS);
  },
  setGroups(groups: GroupOrder[]): void {
    writeJson(KEYS.GROUPS, groups);
  },

  getOrders(): Order[] {
    return readJson<Order[]>(KEYS.ORDERS, DEMO_ORDERS);
  },
  setOrders(orders: Order[]): void {
    writeJson(KEYS.ORDERS, orders);
  },

  getRedeemedRewardIds(): string[] {
    return readJson<string[]>(KEYS.REDEEMED_REWARDS, []);
  },
  setRedeemedRewardIds(ids: string[]): void {
    writeJson(KEYS.REDEEMED_REWARDS, ids);
  },

  getTransactions(): Transaction[] {
    return readJson<Transaction[]>(KEYS.TRANSACTIONS, DEMO_REWARD_TRANSACTIONS);
  },
  setTransactions(txs: Transaction[]): void {
    writeJson(KEYS.TRANSACTIONS, txs);
  },

  resetAllDemoData(): void {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },
};
