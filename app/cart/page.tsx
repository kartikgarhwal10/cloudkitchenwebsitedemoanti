'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  Truck,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { VegBadge } from '@/components/common/VegBadge';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const router = useRouter();
  const {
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
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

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

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-28 h-28 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange text-5xl shadow-inner mb-4">
          🍲
        </div>
        <h1 className="text-3xl font-heading font-black text-brand-dark">
          Your Cart Is Hungry
        </h1>
        <p className="text-sm text-brand-gray-500 max-w-sm mt-2 mb-6">
          Looks like you haven't added anything yet. Explore our handcrafted royal dum biryanis, curries, and sizzling starters!
        </p>
        <Link
          href="/menu"
          className="bg-gradient-to-r from-brand-orange to-brand-red text-white font-heading font-extrabold text-sm px-8 py-3.5 rounded-full shadow-md hover:shadow-glow transition-all active:scale-95 flex items-center space-x-2"
        >
          <span>EXPLORE MENU</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Your Food Cart
            </h1>
            <p className="text-sm text-brand-gray-600 mt-0.5">
              Review your items before proceeding to instant checkout.
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-rose-600 font-bold hover:underline"
          >
            Clear Entire Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {/* Free Delivery Bar */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200/80">
              <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-2">
                <span className="flex items-center">
                  <Truck className="w-4 h-4 mr-1.5 text-brand-orange" />
                  {amountNeededForFreeDelivery > 0
                    ? `Add ${formatPrice(amountNeededForFreeDelivery)} more to unlock FREE Delivery!`
                    : '🎉 Congratulations! You unlocked FREE Express Delivery!'}
                </span>
                <span>{freeDeliveryPercent}%</span>
              </div>
              <div className="w-full h-2 bg-amber-200/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-orange to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${freeDeliveryPercent}%` }}
                />
              </div>
            </div>

            {/* Item Cards */}
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-card flex items-start space-x-4 group"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-stone-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <VegBadge isVeg={item.isVeg} size="sm" showLabel />
                      </div>
                      <h3 className="font-heading font-extrabold text-base sm:text-lg text-brand-dark mt-1">
                        {item.name}
                      </h3>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-300 hover:text-rose-600 transition-colors p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Size & Addon tags */}
                  {(item.selectedSize || (item.selectedAddons && item.selectedAddons.length > 0)) && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {item.selectedSize && (
                        <span className="text-[11px] bg-stone-100 text-stone-700 font-semibold px-2 py-0.5 rounded-md">
                          {item.selectedSize.name}
                        </span>
                      )}
                      {item.selectedAddons?.map((a) => (
                        <span
                          key={a.id}
                          className="text-[11px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-md"
                        >
                          +{a.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Pricing and Quantity Modifier */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                    <span className="text-base sm:text-lg font-heading font-black text-brand-dark">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>

                    <div className="flex items-center space-x-2 bg-stone-100 rounded-xl p-1 border border-stone-200">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-extrabold text-brand-dark w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary & Coupon System per PRD Section 24 & 26 */}
          <div className="lg:col-span-5 space-y-4">
            {/* Coupon Code Section */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-dark mb-3">
                Have a Coupon Code?
              </h3>

              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold text-emerald-950">
                        Coupon '{appliedCoupon.code}' Applied
                      </p>
                      <p className="text-[11px] text-emerald-700">
                        You saved {formatPrice(discount)} on this order!
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. FIRST100, TASTY50"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full pl-10 pr-3 py-3 text-xs uppercase font-bold rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-brand-dark hover:bg-brand-surface text-white text-xs font-bold px-5 py-3 rounded-2xl transition-colors shrink-0"
                  >
                    APPLY
                  </button>
                </form>
              )}

              {/* Quick voucher suggestions */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {['FIRST100', 'TASTY50', 'FREESHIP'].map((c) => (
                  <button
                    key={c}
                    onClick={() => applyCoupon(c)}
                    className="text-[10px] font-bold bg-stone-100 hover:bg-brand-orange/10 hover:text-brand-orange text-stone-600 px-2.5 py-1 rounded-md border border-stone-200 transition-colors"
                  >
                    Use {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Details Breakdown */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card space-y-4">
              <h3 className="font-heading font-bold text-base text-brand-dark border-b border-stone-100 pb-3">
                Order Bill Summary
              </h3>

              <div className="space-y-2 text-xs sm:text-sm text-brand-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-bold text-brand-dark">{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-brand-dark">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-black">FREE</span>
                    ) : (
                      formatPrice(deliveryFee)
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Taxes (5% GST)</span>
                  <span className="font-bold text-brand-dark">{formatPrice(tax)}</span>
                </div>

                <div className="flex justify-between text-lg font-heading font-black text-brand-dark border-t border-stone-200 pt-3">
                  <span>Grand Total</span>
                  <span className="text-brand-orange">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout CTA Button */}
              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-black text-base py-4 rounded-2xl shadow-floating hover:shadow-glow transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-xs text-stone-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Safe & Tamper-Proof Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
