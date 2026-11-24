export interface ProductPackage {
  id: string;
  name: string;
  badge?: string;
  weightText: string;
  countEstimate: string;
  price: number;
  originalPrice: number;
  description: string;
  packagingDetails: string;
  imageUrl: string;
  isPopular?: boolean;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface CartItem {
  id: string;
  packageItem: ProductPackage;
  quantity: number;
  selectedAddons: AddonOption[];
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  packageBought: string;
  content: string;
  helpfulCount: number;
  hasPhoto: boolean;
  photoUrl?: string;
}

export type OrderStatus =
  | 'ordered'
  | 'processing'
  | 'packing'
  | 'shipped'
  | 'delivered'
  | 'refund_requested'
  | 'refunded';

export interface OrderRecord {
  orderNumber: string;
  orderDate: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryDatePreference: string;
  deliveryMemo: string;
  paymentMethod: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  tierDiscountAmount?: number;
  pointsUsed?: number;
  pointsEarned?: number;
  shippingFee: number;
  status: OrderStatus;
  trackingNumber: string;
  refundReason?: string;
  refundDate?: string;
}

export type MembershipTierId = 'ginkgo' | 'silver' | 'gold' | 'premium';

export interface MembershipTier {
  id: MembershipTierId;
  name: string;
  minSpent: number;
  discountRate: number; // e.g., 0, 3, 5, 8 (%)
  pointRuleText: string;
  perkSummary: string;
  badgeClass: string;
}

export interface PointTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'earn' | 'use' | 'refund';
}

export interface UserAccount {
  isLoggedIn: boolean;
  name: string;
  phone: string;
  email: string;
  points: number;
  totalSpent: number;
  pointHistory: PointTransaction[];
}

export interface RecipeItem {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  timeMinutes: number;
  timerSeconds: number;
  description: string;
  imageUrl: string;
  ingredients: string[];
  steps: string[];
  chefTip: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: '보관/유통' | '조리/섭취' | '품질/인증' | '배송/대량구매';
}
