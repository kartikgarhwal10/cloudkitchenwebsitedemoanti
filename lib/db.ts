import {
  initialCategories,
  initialProducts,
  initialCoupons,
  initialOffers,
  initialReviews,
  initialSettings,
  initialDemoOrders,
  initialCustomers,
} from './data/seed-data';
import {
  Category,
  Product,
  Coupon,
  Offer,
  Review,
  BusinessSettings,
  Order,
  Customer,
  OrderStatus,
} from './types';

// In-memory data structures
let categories: Category[] = [...initialCategories];
let products: Product[] = [...initialProducts];
let coupons: Coupon[] = [...initialCoupons];
let offers: Offer[] = [...initialOffers];
let reviews: Review[] = [...initialReviews];
let settings: BusinessSettings = { ...initialSettings };
let orders: Order[] = [...initialDemoOrders];
let customers: Customer[] = [...initialCustomers];

export const db = {
  // Categories
  getCategories: () => categories.filter((c) => c.isActive),
  getAllCategories: () => categories,
  getCategoryBySlug: (slug: string) => categories.find((c) => c.slug === slug),
  getCategoryById: (id: string) => categories.find((c) => c.id === id),
  addCategory: (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: `cat-${Date.now()}`,
    };
    categories.push(newCategory);
    return newCategory;
  },
  updateCategory: (id: string, updates: Partial<Category>) => {
    const idx = categories.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    categories[idx] = { ...categories[idx], ...updates };
    return categories[idx];
  },
  deleteCategory: (id: string) => {
    categories = categories.filter((c) => c.id !== id);
    return true;
  },

  // Products
  getProducts: (filters?: {
    categorySlug?: string;
    categoryId?: string;
    isVeg?: boolean;
    isBestseller?: boolean;
    isFeatured?: boolean;
    search?: string;
    sortBy?: 'popular' | 'price-low' | 'price-high' | 'rating';
  }) => {
    let result = products.filter((p) => p.isAvailable);

    if (filters?.categoryId) {
      result = result.filter((p) => p.categoryId === filters.categoryId);
    }
    if (filters?.categorySlug) {
      const cat = categories.find((c) => c.slug === filters.categorySlug);
      if (cat) {
        result = result.filter((p) => p.categoryId === cat.id);
      }
    }
    if (filters?.isVeg !== undefined) {
      result = result.filter((p) => p.isVeg === filters.isVeg);
    }
    if (filters?.isBestseller) {
      result = result.filter((p) => p.isBestseller);
    }
    if (filters?.isFeatured) {
      result = result.filter((p) => p.isFeatured);
    }
    if (filters?.search) {
      const query = filters.search.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.categoryName.toLowerCase().includes(query) ||
          p.ingredients.some((ing) => ing.toLowerCase().includes(query))
      );
    }

    if (filters?.sortBy === 'price-low') {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (filters?.sortBy === 'price-high') {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (filters?.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // Default: Bestsellers & featured first
      result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    return result;
  },

  getAllProducts: () => products,
  getProductBySlug: (slug: string) => products.find((p) => p.slug === slug),
  getProductById: (id: string) => products.find((p) => p.id === id),
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    products.push(newProduct);
    return newProduct;
  },
  updateProduct: (id: string, updates: Partial<Product>) => {
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    products[idx] = { ...products[idx], ...updates, updatedAt: new Date().toISOString() };
    return products[idx];
  },
  deleteProduct: (id: string) => {
    products = products.filter((p) => p.id !== id);
    return true;
  },

  // Coupons
  getCoupons: () => coupons.filter((c) => c.isActive),
  getAllCoupons: () => coupons,
  getCouponByCode: (code: string) =>
    coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive),
  addCoupon: (coupon: Coupon) => {
    coupons.push(coupon);
    return coupon;
  },
  updateCoupon: (code: string, updates: Partial<Coupon>) => {
    const idx = coupons.findIndex((c) => c.code === code);
    if (idx === -1) return null;
    coupons[idx] = { ...coupons[idx], ...updates };
    return coupons[idx];
  },
  deleteCoupon: (code: string) => {
    coupons = coupons.filter((c) => c.code !== code);
    return true;
  },

  // Offers
  getOffers: () => offers.filter((o) => o.isActive),
  getAllOffers: () => offers,
  addOffer: (offer: Omit<Offer, 'id'>) => {
    const newOffer: Offer = { ...offer, id: `off-${Date.now()}` };
    offers.push(newOffer);
    return newOffer;
  },
  updateOffer: (id: string, updates: Partial<Offer>) => {
    const idx = offers.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    offers[idx] = { ...offers[idx], ...updates };
    return offers[idx];
  },
  deleteOffer: (id: string) => {
    offers = offers.filter((o) => o.id !== id);
    return true;
  },

  // Orders
  getOrders: () => orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  getOrderById: (id: string) => orders.find((o) => o.id === id || o.orderNumber === id),
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'timeline'>) => {
    const orderNumber = `UK${Math.floor(10000 + Math.random() * 90000)}`;
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      timeline: [
        { status: 'Pending', timestamp: nowTime, description: 'Order received', completed: true },
        { status: 'Confirmed', timestamp: nowTime, description: 'Kitchen accepted your order', completed: true },
        { status: 'Preparing', timestamp: 'Pending', description: 'Chef is preparing your food', completed: false },
        { status: 'Out for Delivery', timestamp: 'Pending', description: 'Rider is on the way', completed: false },
        { status: 'Delivered', timestamp: 'Pending', description: 'Delivered to your address', completed: false },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);

    // Update or add customer record
    const existingCust = customers.find((c) => c.phone === orderData.customerPhone);
    if (existingCust) {
      existingCust.totalOrders += 1;
      existingCust.totalSpent += orderData.total;
      existingCust.lastOrderDate = 'Just now';
    } else {
      customers.unshift({
        id: `cust-${Date.now()}`,
        name: orderData.customerName,
        phone: orderData.customerPhone,
        email: orderData.customerEmail,
        totalOrders: 1,
        totalSpent: orderData.total,
        lastOrderDate: 'Just now',
        createdAt: new Date().toISOString(),
      });
    }

    return newOrder;
  },
  updateOrderStatus: (id: string, newStatus: OrderStatus) => {
    const order = orders.find((o) => o.id === id || o.orderNumber === id);
    if (!order) return null;

    order.orderStatus = newStatus;
    order.updatedAt = new Date().toISOString();
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // Update timeline
    const statusOrder: OrderStatus[] = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
    const currentIdx = statusOrder.indexOf(newStatus);

    order.timeline.forEach((step, idx) => {
      if (idx <= currentIdx) {
        step.completed = true;
        if (step.timestamp === 'Pending') step.timestamp = nowTime;
      }
    });

    if (newStatus === 'Delivered') {
      order.estimatedDeliveryMinutes = 0;
      order.paymentStatus = 'Paid';
    }

    return order;
  },

  // Customers
  getCustomers: () => customers,

  // Reviews
  getReviews: () => reviews,

  // Settings
  getSettings: () => settings,
  updateSettings: (newSettings: Partial<BusinessSettings>) => {
    settings = { ...settings, ...newSettings };
    return settings;
  },
};
