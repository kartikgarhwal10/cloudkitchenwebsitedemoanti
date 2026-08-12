export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy' | 'Extra Spicy';

export type ProductSize = {
  id: string;
  name: string;
  priceDelta: number; // e.g. 0 for Regular, 60 for Large
};

export type ProductAddon = {
  id: string;
  name: string;
  price: number;
};

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  categoryId: string;
  categoryName: string;
  image: string;
  isVeg: boolean;
  isAvailable: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  rating: number;
  reviewCount: number;
  ingredients: string[];
  servingInfo: string;
  prepTime: string;
  calories?: string;
  spiceLevel?: SpiceLevel;
  sizes?: ProductSize[];
  addons?: ProductAddon[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
  itemCount: number;
  sortOrder: number;
}

export interface CartItemAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string; // unique item key combining productId, size, and addon IDs
  productId: string;
  name: string;
  slug: string;
  image: string;
  isVeg: boolean;
  basePrice: number;
  unitPrice: number; // base + size + addons
  quantity: number;
  selectedSize?: ProductSize;
  selectedAddons?: CartItemAddon[];
  specialInstructions?: string;
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 20 for 20% or 100 for ₹100
  minOrder: number;
  maxDiscount?: number;
  expiryDate: string;
  isActive: boolean;
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  badge: string;
  discountText: string;
  minOrderText: string;
  bgGradient: string;
  accentColor: string;
  image: string;
  isActive: boolean;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'COD';
export type PaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Refunded';

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  email: string;
  houseFlat: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  deliveryInstructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. UK10248
  customerId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  appliedCoupon?: string;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  deliveryAddress: DeliveryAddress;
  deliverySlot: string; // 'Instant (30-45 mins)' or scheduled
  notes?: string;
  estimatedDeliveryMinutes: number;
  driverName?: string;
  driverPhone?: string;
  driverLocation?: { lat: number; lng: number };
  timeline: {
    status: OrderStatus;
    timestamp: string;
    description: string;
    completed: boolean;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  createdAt: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  date: string;
  comment: string;
  dishOrdered: string;
  verified: boolean;
  avatar?: string;
}

export interface BusinessSettings {
  kitchenName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  openingTime: string;
  closingTime: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  minOrderAmount: number;
  taxRatePercent: number;
  codEnabled: boolean;
  serviceAreas: string[];
}
