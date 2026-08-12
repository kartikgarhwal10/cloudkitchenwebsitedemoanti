'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Bike,
  ChefHat,
  ShoppingBag,
  Phone,
  MessageSquare,
  ShieldCheck,
  MapPin,
  Flame,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useOrders } from '@/context/order-context';
import { OrderStatus } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { VegBadge } from '@/components/common/VegBadge';

interface TrackOrderPageProps {
  params: Promise<{ id: string }>;
}

export default function TrackOrderPage({ params }: TrackOrderPageProps) {
  const routeParams = useParams<{ id: string }>();
  const id = routeParams?.id;
  const { getOrderById, updateOrderStatus } = useOrders();
  const order = id ? getOrderById(id) : undefined;

  const statusSteps: Array<{
    status: OrderStatus;
    title: string;
    description: string;
    icon: any;
  }> = [
    {
      status: 'Pending',
      title: 'Order Placed',
      description: 'Your order has been received by Urban Tadka',
      icon: ShoppingBag,
    },
    {
      status: 'Confirmed',
      title: 'Order Confirmed',
      description: 'Kitchen accepted order & assigned cooking station',
      icon: CheckCircle2,
    },
    {
      status: 'Preparing',
      title: 'Preparing Your Food',
      description: 'Chef is slow cooking your fresh meal in sanitized kitchen',
      icon: ChefHat,
    },
    {
      status: 'Out for Delivery',
      title: 'Out for Delivery',
      description: 'Rider is on the way with heated thermal bags',
      icon: Bike,
    },
    {
      status: 'Delivered',
      title: 'Delivered',
      description: 'Food handed over. Enjoy your royal meal!',
      icon: Sparkles,
    },
  ];

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-heading font-black text-brand-dark mb-2">Order Not Found</h2>
        <p className="text-xs text-brand-gray-500 mb-6">
          Could not find tracking data for #{id || ''}.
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

  const currentStatusIndex = statusSteps.findIndex((s) => s.status === order.orderStatus);

  return (
    <div className="py-8 md:py-14 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Tracking Header Banner */}
        <div className="bg-brand-dark rounded-3xl p-6 sm:p-8 text-white border border-white/10 shadow-floating flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-[11px] font-bold text-amber-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Live Order Tracking</span>
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
              Order #{order.orderNumber}
            </h1>
            <p className="text-xs sm:text-sm text-brand-gray-300">
              {order.orderStatus === 'Delivered'
                ? 'Your order was successfully delivered!'
                : `Estimated Delivery in ${order.estimatedDeliveryMinutes || '25-35'} minutes`}
            </p>
          </div>

          {/* Rider / Kitchen Direct Contact */}
          <div className="flex items-center gap-3 relative z-10">
            <a
              href={`tel:${order.driverPhone || '9123456780'}`}
              className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-2xl flex items-center space-x-2 text-xs font-bold transition-colors border border-white/10"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span className="hidden sm:inline">Call Rider</span>
            </a>

            <a
              href={`https://wa.me/919829012345?text=${encodeURIComponent(
                `Hi Urban Tadka, checking status of my Order #${order.orderNumber}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-2xl flex items-center space-x-2 text-xs font-bold transition-colors shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Help</span>
            </a>
          </div>
        </div>

        {/* Demo Fast-Forward Status Simulation Bar for client review */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-amber-900 font-bold">
            <RotateCcw className="w-4 h-4 text-brand-orange" />
            <span>Interactive Demo Simulator:</span>
            <span className="font-normal text-stone-600 hidden sm:inline">
              (Change status live to see real-time UI progression)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {statusSteps.map((step) => (
              <button
                key={step.status}
                onClick={() => updateOrderStatus(order.id, step.status)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  order.orderStatus === step.status
                    ? 'bg-brand-dark text-white'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {step.title}
              </button>
            ))}
          </div>
        </div>

        {/* Visual 5-Step Status Timeline per PRD Section 35 */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-card space-y-6">
          <h2 className="font-heading font-black text-xl text-brand-dark">
            Order Progress
          </h2>

          <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-stone-200">
            {statusSteps.map((step, idx) => {
              const isCompleted = idx <= currentStatusIndex;
              const isCurrent = idx === currentStatusIndex;
              const Icon = step.icon;

              return (
                <div key={step.status} className="relative flex items-start space-x-4 group">
                  {/* Indicator Dot */}
                  <div
                    className={`absolute -left-6 sm:-left-8 w-6 sm:w-8 h-6 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                      isCurrent
                        ? 'bg-brand-orange text-white ring-4 ring-orange-100 shadow-md animate-pulse'
                        : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-100 text-stone-400 border border-stone-300'
                    }`}
                  >
                    <Icon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-sm sm:text-base font-heading font-bold ${
                          isCurrent
                            ? 'text-brand-orange'
                            : isCompleted
                            ? 'text-brand-dark'
                            : 'text-stone-400'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isCurrent && (
                        <span className="text-[10px] uppercase font-extrabold bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded-full">
                          In Progress
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs mt-0.5 font-medium ${
                        isCompleted ? 'text-brand-gray-600' : 'text-stone-400'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Driver Card & Delivery Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Driver Card */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-red text-white flex items-center justify-center font-heading font-black text-xl shadow-md">
              VG
            </div>
            <div className="flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Assigned Delivery Partner
              </span>
              <h3 className="font-heading font-bold text-base text-brand-dark mt-1">
                {order.driverName || 'Vikram Gurjar'}
              </h3>
              <p className="text-xs text-brand-gray-500 font-medium">
                Vaccinated • Temperature Checked (98.4°F)
              </p>
            </div>
          </div>

          {/* Delivery Address Box */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card space-y-1 text-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">
              Delivery Destination
            </p>
            <p className="font-bold text-brand-dark text-sm">
              {order.deliveryAddress.fullName}
            </p>
            <p className="text-brand-gray-600">
              {order.deliveryAddress.houseFlat}, {order.deliveryAddress.street},{' '}
              {order.deliveryAddress.area}, Jaipur
            </p>
            {order.deliveryAddress.deliveryInstructions && (
              <p className="text-stone-500 italic pt-1">
                Note: "{order.deliveryAddress.deliveryInstructions}"
              </p>
            )}
          </div>
        </div>

        {/* Order Items Receipt Summary */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-card space-y-4">
          <h3 className="font-heading font-bold text-base text-brand-dark border-b border-stone-100 pb-3">
            Ordered Items ({order.items.length})
          </h3>

          <div className="space-y-2.5">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs sm:text-sm">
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

          <div className="border-t border-stone-200 pt-3 flex justify-between text-base font-heading font-black text-brand-dark">
            <span>Total Paid ({order.paymentMethod})</span>
            <span className="text-brand-orange">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
