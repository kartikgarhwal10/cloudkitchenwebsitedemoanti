'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  CreditCard,
  Banknote,
  Smartphone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Lock,
  Flame,
  AlertCircle,
  QrCode,
} from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useOrders } from '@/context/order-context';
import { useToast } from '@/context/toast-context';
import { PaymentMethod, DeliveryAddress } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { VegBadge } from '@/components/common/VegBadge';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, itemCount, subtotal, discount, appliedCoupon, deliveryFee, tax, total, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { error, success } = useToast();

  // Form State
  const [formData, setFormData] = useState({
    fullName: 'Rahul Sharma',
    phone: '9876543210',
    email: 'rahul.sharma@example.com',
    houseFlat: 'Flat 402, Royal Palms Residency',
    street: 'Queens Road',
    area: 'Vaishali Nagar',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302021',
    landmark: 'Near National Handloom',
    deliveryInstructions: 'Please leave with security or ring bell',
  });

  const [deliverySlot, setDeliverySlot] = useState('Instant (30–45 mins)');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Form input handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      error('Please enter your full name');
      return false;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      error('Please enter a valid 10-digit mobile number');
      return false;
    }
    if (!formData.houseFlat.trim() || !formData.area.trim()) {
      error('Please provide complete delivery address');
      return false;
    }
    return true;
  };

  const handlePlaceOrderClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (items.length === 0) {
      error('Your cart is empty');
      router.push('/menu');
      return;
    }

    if (paymentMethod === 'COD') {
      // Direct placement for COD
      setIsProcessing(true);
      setTimeout(() => {
        const order = createOrder({
          customerName: formData.fullName,
          customerPhone: formData.phone.startsWith('+91') ? formData.phone : `+91 ${formData.phone}`,
          customerEmail: formData.email,
          items,
          subtotal,
          discount,
          appliedCoupon: appliedCoupon?.code,
          deliveryFee,
          tax,
          total,
          paymentMethod: 'COD',
          paymentStatus: 'Pending',
          orderStatus: 'Confirmed',
          deliveryAddress: formData,
          deliverySlot,
          notes: formData.deliveryInstructions,
          estimatedDeliveryMinutes: 35,
        });

        clearCart();
        setIsProcessing(false);
        router.push(`/order-success/${order.id}`);
      }, 1200);
    } else {
      // Open Simulated Payment Gateway Modal for Online/UPI/Card
      setShowPaymentModal(true);
    }
  };

  const handleOnlinePaymentSuccess = () => {
    setIsProcessing(true);
    setShowPaymentModal(false);

    setTimeout(() => {
      const order = createOrder({
        customerName: formData.fullName,
        customerPhone: formData.phone.startsWith('+91') ? formData.phone : `+91 ${formData.phone}`,
        customerEmail: formData.email,
        items,
        subtotal,
        discount,
        appliedCoupon: appliedCoupon?.code,
        deliveryFee,
        tax,
        total,
        paymentMethod,
        paymentStatus: 'Paid',
        orderStatus: 'Confirmed',
        deliveryAddress: formData,
        deliverySlot,
        notes: formData.deliveryInstructions,
        estimatedDeliveryMinutes: 30,
      });

      clearCart();
      setIsProcessing(false);
      router.push(`/order-success/${order.id}`);
    }, 800);
  };

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-heading font-black text-brand-dark mb-2">No Items In Cart</h2>
        <p className="text-xs text-brand-gray-500 mb-6">Add dishes from our menu to begin checkout.</p>
        <Link
          href="/menu"
          className="bg-brand-orange text-white font-bold text-xs px-6 py-3 rounded-full shadow"
        >
          GO TO MENU
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-14 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Checkout Header */}
        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl w-fit mb-6">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Encrypted Distraction-Free Checkout</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mb-8">
          Complete Your Order
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Sections (Customer Info, Address, Delivery Slot, Payment) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Customer Contact Information per PRD Section 28 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-card space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-stone-100">
                <span className="w-7 h-7 rounded-xl bg-brand-orange text-white text-xs font-black flex items-center justify-center">
                  1
                </span>
                <h2 className="font-heading font-extrabold text-lg text-brand-dark">
                  Customer Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Mobile Number (For Delivery OTP) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="9876543210"
                      className="w-full pl-12 pr-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Email (For Digital Receipt)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Address per PRD Section 29 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-card space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-stone-100">
                <span className="w-7 h-7 rounded-xl bg-brand-orange text-white text-xs font-black flex items-center justify-center">
                  2
                </span>
                <h2 className="font-heading font-extrabold text-lg text-brand-dark">
                  Delivery Address
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    House / Flat / Tower / Floor *
                  </label>
                  <input
                    type="text"
                    name="houseFlat"
                    value={formData.houseFlat}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Flat 402, Royal Palms Residency"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Street / Colony / Main Road *
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Queens Road"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Locality / Area (Jaipur) *
                  </label>
                  <select
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white font-medium"
                  >
                    <option value="Vaishali Nagar">Vaishali Nagar</option>
                    <option value="Mansarovar">Mansarovar</option>
                    <option value="C-Scheme">C-Scheme</option>
                    <option value="Malviya Nagar">Malviya Nagar</option>
                    <option value="Raja Park">Raja Park</option>
                    <option value="Civil Lines">Civil Lines</option>
                    <option value="Jagatpura">Jagatpura</option>
                    <option value="Tonk Road">Tonk Road</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Nearby Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="e.g. Near National Handloom"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Pincode
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                    Rider Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    name="deliveryInstructions"
                    value={formData.deliveryInstructions}
                    onChange={handleChange}
                    placeholder="e.g. Please call when you reach the gate / Do not ring bell"
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method per PRD Section 31 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-card space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-stone-100">
                <span className="w-7 h-7 rounded-xl bg-brand-orange text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <h2 className="font-heading font-extrabold text-lg text-brand-dark">
                  Select Payment Method
                </h2>
              </div>

              <div className="space-y-3 pt-2">
                {/* UPI Option */}
                <label
                  onClick={() => setPaymentMethod('UPI')}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'UPI'
                      ? 'border-brand-orange bg-brand-orange/5 font-bold text-brand-dark'
                      : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-brand-dark">
                        Instant UPI Payment (Recommended)
                      </p>
                      <p className="text-xs text-brand-gray-500 font-normal">
                        Google Pay, PhonePe, Paytm, BHIM, CRED
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'UPI' ? 'border-brand-orange' : 'border-stone-300'
                    }`}
                  >
                    {paymentMethod === 'UPI' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                    )}
                  </div>
                </label>

                {/* Credit / Debit Card Option */}
                <label
                  onClick={() => setPaymentMethod('Card')}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'Card'
                      ? 'border-brand-orange bg-brand-orange/5 font-bold text-brand-dark'
                      : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-brand-dark">Credit & Debit Cards</p>
                      <p className="text-xs text-brand-gray-500 font-normal">
                        Visa, Mastercard, RuPay, Maestro
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'Card' ? 'border-brand-orange' : 'border-stone-300'
                    }`}
                  >
                    {paymentMethod === 'Card' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                    )}
                  </div>
                </label>

                {/* Cash on Delivery Option */}
                <label
                  onClick={() => setPaymentMethod('COD')}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'COD'
                      ? 'border-brand-orange bg-brand-orange/5 font-bold text-brand-dark'
                      : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-brand-dark">Cash on Delivery (COD)</p>
                      <p className="text-xs text-brand-gray-500 font-normal">
                        Pay cash or scan rider's QR upon arrival
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'COD' ? 'border-brand-orange' : 'border-stone-300'
                    }`}
                  >
                    {paymentMethod === 'COD' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
                    )}
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Order Summary per PRD Section 32 */}
          <div className="lg:col-span-5 sticky top-24 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-card space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h3 className="font-heading font-extrabold text-base text-brand-dark">
                  Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                </h3>
                <Link href="/cart" className="text-xs font-bold text-brand-orange hover:underline">
                  Edit Cart
                </Link>
              </div>

              {/* Items Mini List */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2 truncate">
                      <VegBadge isVeg={item.isVeg} size="sm" />
                      <span className="font-bold text-brand-dark truncate max-w-[170px]">
                        {item.name}
                      </span>
                      <span className="text-stone-400 font-bold">x{item.quantity}</span>
                    </div>
                    <span className="font-extrabold text-brand-dark shrink-0">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Calculations Breakdown */}
              <div className="space-y-2 text-xs text-brand-gray-600 border-t border-stone-100 pt-3">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span className="font-bold text-brand-dark">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Delivery Fee</span>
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

              {/* Place Order CTA */}
              <button
                onClick={handlePlaceOrderClick}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-black text-base py-4 rounded-2xl shadow-floating hover:shadow-glow transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 active:scale-95"
              >
                {isProcessing ? (
                  <span>Securing Order...</span>
                ) : (
                  <>
                    <span>PLACE ORDER</span>
                    <span>•</span>
                    <span>{formatPrice(total)}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-stone-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified Kitchen • Fresh Hot Preparation Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Payment Gateway Modal per PRD Section 33 */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-floating max-w-md w-full p-6 border border-stone-200 space-y-5 animate-slide-up text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mx-auto">
              <QrCode className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-heading font-black text-xl text-brand-dark">
                Urban Tadka Secure Payment
              </h3>
              <p className="text-xs text-brand-gray-500 mt-1">
                Simulated Sandbox Gateway (Razorpay / UPI Verified)
              </p>
            </div>

            <div className="p-4 bg-brand-cream rounded-2xl border border-stone-200 text-left space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-stone-500">Merchant</span>
                <span className="font-bold text-brand-dark">Urban Tadka Kitchen</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-stone-500">Customer</span>
                <span className="font-bold text-brand-dark">{formData.fullName}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold border-t border-stone-200 pt-2">
                <span>Amount Payable</span>
                <span className="text-brand-orange font-heading text-base">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleOnlinePaymentSuccess}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl shadow transition-colors flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simulate Successful Payment (₹{total})</span>
              </button>

              <button
                onClick={() => setShowPaymentModal(false)}
                className="w-full bg-stone-100 hover:bg-stone-200 text-brand-gray-700 font-semibold text-xs py-2.5 rounded-xl transition-colors"
              >
                Cancel / Change Method
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
