'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Truck,
  Percent,
} from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { VegBadge } from './VegBadge';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const router = useRouter();
  const {
    isCartOpen,
    setIsCartOpen,
    items,
    itemCount,
    subtotal,
    deliveryFee,
    freeDeliveryThreshold,
    amountNeededForFreeDelivery,
    discount,
    appliedCoupon,
    tax,
    total,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim());
      setCouponInput('');
    }
  };

  const freeDeliveryPercent = Math.min(
    100,
    Math.round((subtotal / freeDeliveryThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-brand-cream border-l border-stone-200 shadow-2xl flex flex-col justify-between">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-brand-dark leading-none">
                  Your Cart
                </h3>
                <p className="text-xs text-brand-gray-500 font-medium mt-1">
                  {itemCount} {itemCount === 1 ? 'dish' : 'dishes'} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-stone-400 hover:text-brand-dark hover:bg-stone-100 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Milestone Banner */}
          {subtotal > 0 && (
            <div className="bg-amber-50/80 px-4 py-3 border-b border-amber-200/60 shrink-0">
              <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-1.5">
                <span className="flex items-center">
                  <Truck className="w-4 h-4 mr-1 text-brand-orange" />
                  {amountNeededForFreeDelivery > 0
                    ? `Add ${formatPrice(amountNeededForFreeDelivery)} more for FREE Delivery!`
                    : '🎉 Congratulations! You unlocked FREE Delivery!'}
                </span>
                <span>{freeDeliveryPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-amber-200/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-orange to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${freeDeliveryPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Drawer Body Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.length === 0 ? (
              /* Empty Cart State per PRD Section 25 */
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange text-4xl shadow-inner">
                  🍲
                </div>
                <div>
                  <h4 className="text-xl font-heading font-extrabold text-brand-dark">
                    Your Cart Is Hungry
                  </h4>
                  <p className="text-xs text-brand-gray-500 mt-1 max-w-xs">
                    Looks like you haven't added anything delicious yet. Browse our handcrafted chef specials!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    router.push('/menu');
                  }}
                  className="bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs px-6 py-3 rounded-full shadow-md transition-transform active:scale-95"
                >
                  EXPLORE MENU
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-sm flex items-start space-x-3 group"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-1.5">
                        <VegBadge isVeg={item.isVeg} size="sm" />
                        <h4 className="text-xs sm:text-sm font-bold text-brand-dark truncate leading-snug">
                          {item.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-300 hover:text-rose-600 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Size and Addons pill tags */}
                    {(item.selectedSize || (item.selectedAddons && item.selectedAddons.length > 0)) && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.selectedSize && (
                          <span className="text-[10px] bg-stone-100 text-stone-600 font-semibold px-1.5 py-0.5 rounded">
                            {item.selectedSize.name}
                          </span>
                        )}
                        {item.selectedAddons?.map((a) => (
                          <span
                            key={a.id}
                            className="text-[10px] bg-emerald-50 text-emerald-700 font-medium px-1.5 py-0.5 rounded"
                          >
                            +{a.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2.5">
                      <span className="text-xs sm:text-sm font-extrabold text-brand-dark">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>

                      {/* Quantity Modifier */}
                      <div className="flex items-center space-x-2 bg-stone-100 rounded-lg p-1 border border-stone-200">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-extrabold text-brand-dark w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer Bill & Actions */}
          {items.length > 0 && (
            <div className="bg-white border-t border-stone-200 p-4 sm:p-5 space-y-3.5 shrink-0 shadow-lg">
              {/* Coupon Form Input */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <div>
                      <p className="text-xs font-bold text-emerald-900">
                        Coupon '{appliedCoupon.code}' Applied!
                      </p>
                      <p className="text-[10.5px] text-emerald-700">
                        Saved {formatPrice(discount)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-rose-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Coupon (FIRST100, TASTY50)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full pl-9 pr-3 py-2 text-xs uppercase font-bold rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-brand-dark hover:bg-brand-surface text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shrink-0"
                  >
                    APPLY
                  </button>
                </form>
              )}

              {/* Bill Details Summary */}
              <div className="space-y-1.5 text-xs text-brand-gray-600 border-t border-stone-100 pt-2.5">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span className="font-semibold text-brand-dark">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-brand-dark">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE</span>
                    ) : (
                      formatPrice(deliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (5% GST)</span>
                  <span className="font-semibold text-brand-dark">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-brand-dark border-t border-stone-200 pt-2">
                  <span>Grand Total</span>
                  <span className="text-brand-orange">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  router.push('/checkout');
                }}
                className="w-full bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-extrabold text-sm py-3.5 rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
