export interface User {
  id: string;
  name: string;
  email: string;
  isDemo: boolean;
  avatarUrl?: string;
}

export interface StudentProfile {
  userId: string;
  name: string;
  email: string;
  campusId: string;
  campusName: string;
  hostelOrBlock: string;
  graduationYear: number;
  dietaryPreference: 'all' | 'veg' | 'non-veg';
  rewardPoints: number;
  totalSavings: number;
  totalOrders: number;
  verifiedCampus: boolean;
}

export interface PickupLocation {
  id: string;
  campusId: string;
  name: string;
  landmark: string;
  estimatedWalkMins: number;
  activeDropSlots: string[];
  isDemoLocation: boolean;
}

export interface Campus {
  id: string;
  name: string;
  shortName: string;
  city: string;
  activeStudentsDemo: number;
  pickupLocations: PickupLocation[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  isUnder99?: boolean;
  isLateNight?: boolean;
  calories?: number;
  prepTimeMins: number;
  imageUrl: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviewCount: number;
  deliveryTimeMins: number;
  pickupTimeMins: number;
  priceForOne: number;
  isPureVeg: boolean;
  supportsCampusPickup: boolean;
  campusIds: string[];
  studentOfferText: string;
  discountPercent: number;
  imageUrl: string;
  menu: MenuItem[];
}

export interface CartItem {
  menuItem: MenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
}

export interface Cart {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];
  appliedOfferId: string | null;
  fulfillmentMode: 'pickup' | 'delivery';
}

export type SplitMode = 'by_items' | 'equal';

export interface GroupMemberItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  isVeg: boolean;
}

export interface GroupMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  isHost: boolean;
  hasCompleted: boolean;
  items: GroupMemberItem[];
}

export type GroupOrderStatus = 'open' | 'locked' | 'placed' | 'preparing' | 'ready' | 'completed';

export interface GroupOrder {
  id: string;
  name: string;
  campusId: string;
  campusName: string;
  restaurantId: string;
  restaurantName: string;
  fulfillmentMode: 'pickup' | 'delivery';
  pickupLocationName?: string;
  deadlineLabel: string;
  inviteCode: string;
  inviteLink: string;
  status: GroupOrderStatus;
  splitMode: SplitMode;
  discountAmount: number;
  deliveryFee: number;
  packagingFee: number;
  members: GroupMember[];
  createdAt: string;
}

export type PickupStatus = 'placed' | 'preparing' | 'ready' | 'collected';

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  isVeg: boolean;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  campusId: string;
  campusName: string;
  items: OrderItem[];
  isGroupOrder: boolean;
  groupName?: string;
  groupMemberCount?: number;
  fulfillmentMode: 'pickup' | 'delivery';
  pickupLocation?: string;
  pickupSlot?: string;
  pickupStatus: PickupStatus;
  subtotal: number;
  discount: number;
  fees: number;
  total: number;
  estimatedMins: number;
  createdAt: string;
  pickupCode: string;
}

export interface StudentOffer {
  id: string;
  title: string;
  code: string;
  description: string;
  badge: string;
  discountType: 'flat' | 'percent' | 'free_pickup';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  category: 'under_99' | 'group' | 'bundle' | 'pickup' | 'weekly';
  validUntilLabel: string;
  isDemoOffer: boolean;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  valueLabel: string;
  category: 'voucher' | 'freebie' | 'perk';
  redeemed?: boolean;
}

export interface Transaction {
  id: string;
  title: string;
  pointsDelta: number;
  dateLabel: string;
  type: 'earned' | 'redeemed';
}

export interface MemberBillBreakdown {
  memberId: string;
  memberName: string;
  initials: string;
  color: string;
  isHost: boolean;
  itemsSubtotal: number;
  sharedFees: number;
  discountShare: number;
  finalAmount: number;
  items: GroupMemberItem[];
}

export interface GroupBillSummary {
  groupSubtotal: number;
  totalFees: number;
  totalDiscount: number;
  finalGroupTotal: number;
  memberBreakdowns: MemberBillBreakdown[];
}
