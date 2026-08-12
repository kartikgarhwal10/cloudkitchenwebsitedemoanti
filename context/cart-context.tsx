'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { CartItem, CartItemAddon, Product, ProductSize, Coupon } from '@/lib/types';
import { useToast } from './toast-context';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  amountNeededForFreeDelivery: number;
  discount: number;
  appliedCoupon: Coupon | null;
  tax: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  selectedProductForCustomization: Product | null;
  openCustomizationModal: (product: Product) => void;
  closeCustomizationModal: () => void;
  addToCart: (
    product: Product,
    size?: ProductSize,
    addons?: CartItemAddon[],
    specialInstructions?: string
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  applyCoupon: (couponCode: string) => { success: boolean; message: string };
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 40;
const TAX_PERCENT = 0.05; // 5% GST

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedProductForCustomization, setSelectedProductForCustomization] = useState<Product | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const { success, error, info } = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('urban_tadka_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      }
      const savedCoupon = localStorage.getItem('urban_tadka_coupon');
      if (savedCoupon) {
        setAppliedCoupon(JSON.parse(savedCoupon));
      }
    } catch (e) {
      console.error('Error loading cart from storage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('urban_tadka_cart', JSON.stringify(items));
      if (appliedCoupon) {
        localStorage.setItem('urban_tadka_coupon', JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem('urban_tadka_coupon');
      }
    } catch (e) {
      console.error('Error saving cart to storage', e);
    }
  }, [items, appliedCoupon, isLoaded]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  // Delivery fee logic
  const isFreeDeliveryByCoupon = appliedCoupon?.code.toUpperCase() === 'FREESHIP';
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD || isFreeDeliveryByCoupon
      ? 0
      : STANDARD_DELIVERY_FEE;

  const amountNeededForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  // Discount calculation
  let discount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountType === 'fixed') {
      discount = appliedCoupon.discountValue;
    } else if (appliedCoupon.discountType === 'percentage') {
      const calculated = (subtotal * appliedCoupon.discountValue) / 100;
      discount = appliedCoupon.maxDiscount
        ? Math.min(calculated, appliedCoupon.maxDiscount)
        : calculated;
    }
  }

  // Tax calculation (5% on subtotal after discount)
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = subtotal > 0 ? Math.round(taxableAmount * TAX_PERCENT) : 0;

  const total = Math.max(0, Math.round(subtotal - discount + deliveryFee + tax));

  const openCustomizationModal = useCallback((product: Product) => {
    setSelectedProductForCustomization(product);
  }, []);

  const closeCustomizationModal = useCallback(() => {
    setSelectedProductForCustomization(null);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      size?: ProductSize,
      addons?: CartItemAddon[],
      specialInstructions?: string
    ) => {
      // If product has sizes or addons and none provided, trigger modal
      if ((product.sizes?.length || product.addons?.length) && !size && !addons) {
        setSelectedProductForCustomization(product);
        return;
      }

      const basePrice = product.discountPrice || product.price;
      const sizePrice = size?.priceDelta || 0;
      const addonsPrice = addons ? addons.reduce((sum, a) => sum + a.price, 0) : 0;
      const unitPrice = basePrice + sizePrice + addonsPrice;

      // Unique Cart Item ID
      const sizeId = size ? size.id : 'default';
      const addonIds = addons ? addons.map((a) => a.id).sort().join('-') : 'none';
      const cartItemId = `${product.id}-${sizeId}-${addonIds}`;

      setItems((prev) => {
        const existingIdx = prev.findIndex((item) => item.id === cartItemId);
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + 1,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              id: cartItemId,
              productId: product.id,
              name: product.name,
              slug: product.slug,
              image: product.image,
              isVeg: product.isVeg,
              basePrice,
              unitPrice,
              quantity: 1,
              selectedSize: size,
              selectedAddons: addons,
              specialInstructions,
            },
          ];
        }
      });

      success(`Added "${product.name}" to cart!`);
    },
    [success]
  );

  const updateQuantity = useCallback(
    (cartItemId: string, delta: number) => {
      setItems((prev) => {
        return prev
          .map((item) => {
            if (item.id === cartItemId) {
              const newQty = item.quantity + delta;
              return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
          })
          .filter(Boolean) as CartItem[];
      });
    },
    []
  );

  const removeFromCart = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedCoupon(null);
  }, []);

  const applyCoupon = useCallback(
    (couponCode: string) => {
      const code = couponCode.trim().toUpperCase();

      const availableCoupons: Record<string, Coupon> = {
        FIRST100: {
          code: 'FIRST100',
          description: 'Flat ₹100 OFF on your first order above ₹499',
          discountType: 'fixed',
          discountValue: 100,
          minOrder: 499,
          expiryDate: '2026-12-31',
          isActive: true,
        },
        TASTY50: {
          code: 'TASTY50',
          description: 'Get 20% OFF up to ₹150 on orders above ₹399',
          discountType: 'percentage',
          discountValue: 20,
          minOrder: 399,
          maxDiscount: 150,
          expiryDate: '2026-12-31',
          isActive: true,
        },
        FREESHIP: {
          code: 'FREESHIP',
          description: 'Free delivery on all orders above ₹299',
          discountType: 'fixed',
          discountValue: 40,
          minOrder: 299,
          expiryDate: '2026-12-31',
          isActive: true,
        },
        WEEKEND20: {
          code: 'WEEKEND20',
          description: 'Flat ₹75 OFF on orders above ₹449',
          discountType: 'fixed',
          discountValue: 75,
          minOrder: 449,
          expiryDate: '2026-12-31',
          isActive: true,
        },
      };

      const found = availableCoupons[code];

      if (!found) {
        error(`Invalid coupon code "${code}". Try FIRST100 or TASTY50!`);
        return { success: false, message: 'Invalid or expired coupon code' };
      }

      if (subtotal < found.minOrder) {
        error(`Add items worth ₹${found.minOrder - subtotal} more to use ${code}`);
        return {
          success: false,
          message: `Minimum order amount of ₹${found.minOrder} required`,
        };
      }

      setAppliedCoupon(found);
      success(`Coupon "${found.code}" applied successfully!`);
      return { success: true, message: 'Coupon applied successfully' };
    },
    [subtotal, success, error]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    info('Coupon removed');
  }, [info]);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        deliveryFee,
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
        amountNeededForFreeDelivery,
        discount,
        appliedCoupon,
        tax,
        total,
        isCartOpen,
        setIsCartOpen,
        selectedProductForCustomization,
        openCustomizationModal,
        closeCustomizationModal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
