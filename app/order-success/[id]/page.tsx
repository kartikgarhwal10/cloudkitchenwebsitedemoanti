'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  MapPin,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Phone,
  MessageSquare,
  ShieldCheck,
  Flame,
} from 'lucide-react';
import { useOrders } from '@/context/order-context';
import { formatPrice } from '@/lib/utils';
import { VegBadge } from '@/components/common/VegBadge';

interface OrderSuccessPageProps {
  params: Promise<{ id: string }>;
}

export default function OrderSuccessPage({ params }: OrderSuccessPageProps) {
  const routeParams = useParams<{ id: string }>();
  const id = routeParams?.id;
  const router = useRouter();
  const { getOrderById } = useOrders();
  const order = id ? getOrderById(id) : undefined;

  // Trigger celebration confetti on mount
  useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // safe fallback if canvas is unavailable
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-heading font-bold text-brand-dark mb-2">Order Not Found</h2>
        <p className="text-xs text-brand-gray-500 mb-6">
          We couldn't locate order reference #{id || ''}.
        </p>
        <Link
          href="/menu"
          className="bg-brand-orange text-white font-bold text-xs px-6 py-3 rounded-full shadow"
        >
          BACK TO MENU
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 md:py-16 bg-brand-cream min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Card Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-card text-center space-y-6">
          {/* Animated Success Check */}
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 border-2 border-emerald-200 flex items-center justify-center mx-auto shadow-inner animate-bounce">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Order Successfully Received</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Order Confirmed!
            </h1>
            <p className="text-sm text-brand-gray-600 mt-2 max-w-md mx-auto">
              Your delicious order is on its way to our kitchen. Chef is getting your food ready fresh and hot!
            </p>
          </div>

          {/* Key Metric Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-brand-cream p-4 rounded-2xl border border-stone-200 text-left">
            <div>
              <p className="text-[10px] text-stone-400 font-bold uppercase">Order Reference</p>
              <p className="text-sm font-extrabold text-brand-dark mt-0.5">
                #{order.orderNumber}
              </p>
            </div>

            <div>
              <p className="text-[10px] text-stone-400 font-bold uppercase">Est. Delivery</p>
              <p className="text-sm font-extrabold text-emerald-700 mt-0.5 flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1" />
                30–45 Mins
              </p>
            </div>

            <div>
              <p className="text-[10px] text-stone-400 font-bold uppercase">Payment</p>
              <p className="text-sm font-extrabold text-brand-dark mt-0.5">
                {order.paymentMethod} ({order.paymentStatus})
              </p>
            </div>

            <div>
              <p className="text-[10px] text-stone-400 font-bold uppercase">Total Amount</p>
              <p className="text-sm font-heading font-black text-brand-orange mt-0.5">
                {formatPrice(order.total)}
              </p>
            </div>
          </div>

          {/* Ordered Dishes Receipt List */}
          <div className="border-t border-stone-100 pt-6 text-left space-y-3">
            <h3 className="font-heading font-bold text-sm text-brand-dark uppercase tracking-wider">
              Ordered Dishes ({order.items.reduce((s, i) => s + i.quantity, 0)} Items)
            </h3>

            <div className="space-y-2 divide-y divide-stone-100">
              {order.items.map((item, idx) => (
                <div key={idx} className="pt-2 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center space-x-2">
                    <VegBadge isVeg={item.isVeg} size="sm" />
                    <span className="font-bold text-brand-dark">{item.name}</span>
                    <span className="text-stone-400 font-bold">x{item.quantity}</span>
                  </div>
                  <span className="font-extrabold text-brand-dark">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Location Confirmation */}
          <div className="border-t border-stone-100 pt-4 text-left text-xs text-brand-gray-600 flex items-start space-x-2.5">
            <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-brand-dark">Delivering to {order.deliveryAddress.fullName}:</p>
              <p>
                {order.deliveryAddress.houseFlat}, {order.deliveryAddress.street},{' '}
                {order.deliveryAddress.area}, {order.deliveryAddress.city} -{' '}
                {order.deliveryAddress.pincode}
              </p>
              <p className="text-stone-400 mt-0.5">Phone: {order.deliveryAddress.phone}</p>
            </div>
          </div>

          {/* Action CTAs per PRD Section 34 */}
          <div className="border-t border-stone-100 pt-6 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/track-order/${order.id}`}
              className="flex-1 bg-gradient-to-r from-brand-orange to-brand-red text-white font-heading font-extrabold text-sm py-4 rounded-2xl shadow-floating hover:shadow-glow transition-all active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>TRACK LIVE ORDER</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/menu"
              className="flex-1 bg-stone-100 hover:bg-stone-200 text-brand-dark font-heading font-bold text-sm py-4 rounded-2xl transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>CONTINUE SHOPPING</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
