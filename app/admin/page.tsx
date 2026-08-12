'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  IndianRupee,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  ArrowUpRight,
  TrendingUp,
  Eye,
  ChevronRight,
  Flame,
  UserCheck,
} from 'lucide-react';
import { useOrders } from '@/context/order-context';
import { initialProducts } from '@/lib/data/seed-data';
import { formatPrice, formatDate } from '@/lib/utils';
import { OrderStatus } from '@/lib/types';

export default function AdminDashboardPage() {
  const { orders, updateOrderStatus } = useOrders();

  // Calculate Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'Paid' ? o.total : 0), 0);
  const pendingOrders = orders.filter(
    (o) => o.orderStatus === 'Pending' || o.orderStatus === 'Confirmed' || o.orderStatus === 'Preparing'
  );
  const completedOrders = orders.filter((o) => o.orderStatus === 'Delivered');

  const kpis = [
    {
      title: "Today's Orders",
      value: orders.length,
      subtext: '+18% vs yesterday',
      icon: ShoppingBag,
      color: 'from-orange-500 to-amber-500',
      textColor: 'text-brand-orange',
    },
    {
      title: "Today's Revenue",
      value: formatPrice(totalRevenue || 4850),
      subtext: '94% paid online',
      icon: IndianRupee,
      color: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-600',
    },
    {
      title: 'Active / Cooking',
      value: pendingOrders.length,
      subtext: 'In kitchen prep',
      icon: Clock,
      color: 'from-amber-500 to-yellow-600',
      textColor: 'text-amber-600',
    },
    {
      title: 'Fulfilled Orders',
      value: completedOrders.length,
      subtext: '100% on-time delivery',
      icon: CheckCircle2,
      color: 'from-blue-500 to-indigo-600',
      textColor: 'text-blue-600',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
            Kitchen Dashboard Overview
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Real-time analytics, kitchen station queues, and sales telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/orders"
            className="bg-brand-dark hover:bg-stone-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors flex items-center space-x-1.5"
          >
            <ShoppingBag className="w-4 h-4 text-brand-orange" />
            <span>Manage Orders ({orders.length})</span>
          </Link>
          <Link
            href="/admin/products"
            className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors flex items-center space-x-1.5"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Menu Dishes</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Row per PRD Section 67 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-sm flex items-center justify-between group hover:border-brand-orange/40 transition-all"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  {kpi.title}
                </p>
                <p className="font-heading font-black text-2xl sm:text-3xl text-stone-900 mt-1">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {kpi.subtext}
                </p>
              </div>

              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${kpi.color} text-white flex items-center justify-center shadow-md`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Analytics & Top Dishes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Hourly Sales Trend & Kitchen Load */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-bold text-lg text-stone-900">
                Peak Kitchen Order Volume
              </h2>
              <p className="text-xs text-stone-500">Order traffic across today's lunch and dinner slots</p>
            </div>
            <span className="text-xs font-extrabold bg-stone-100 text-stone-700 px-3 py-1 rounded-full">
              Today (Live)
            </span>
          </div>

          {/* Graphical Histogram Visualization */}
          <div className="h-48 flex items-end justify-between gap-2 pt-6 border-b border-stone-100 pb-2">
            {[
              { time: '11 AM', height: '30%', orders: 4 },
              { time: '12 PM', height: '65%', orders: 12 },
              { time: '1 PM', height: '95%', orders: 28, isPeak: true },
              { time: '2 PM', height: '80%', orders: 20 },
              { time: '3 PM', height: '40%', orders: 6 },
              { time: '5 PM', height: '25%', orders: 3 },
              { time: '7 PM', height: '70%', orders: 15 },
              { time: '8 PM', height: '100%', orders: 32, isPeak: true },
              { time: '9 PM', height: '90%', orders: 26 },
              { time: '10 PM', height: '50%', orders: 10 },
            ].map((slot, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-[10px] font-bold text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {slot.orders}
                </span>
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    slot.isPeak
                      ? 'bg-gradient-to-t from-brand-orange to-brand-red'
                      : 'bg-stone-200 group-hover:bg-stone-300'
                  }`}
                  style={{ height: slot.height }}
                />
                <span className="text-[10px] text-stone-500 font-semibold mt-1 truncate">
                  {slot.time}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded bg-brand-orange" />
              <span className="font-semibold">Rush Hour Peaks (Lunch & Dinner)</span>
            </div>
            <p className="font-bold text-stone-800">Average Turnaround: 32 mins</p>
          </div>
        </div>

        {/* Right: Top Best-Selling Dishes */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-stone-900">
              Top Selling Dishes
            </h2>
            <Flame className="w-4 h-4 text-brand-orange" />
          </div>

          <div className="space-y-3.5">
            {initialProducts.slice(0, 5).map((dish, i) => (
              <div key={dish.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2.5 truncate">
                  <span className="w-5 h-5 rounded-md bg-stone-100 font-bold text-stone-600 flex items-center justify-center text-[10px]">
                    {i + 1}
                  </span>
                  <div className="truncate">
                    <p className="font-bold text-stone-900 truncate max-w-[130px]">{dish.name}</p>
                    <p className="text-[10px] text-stone-400">{dish.categoryName}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-extrabold text-stone-900">{formatPrice(dish.discountPrice || dish.price)}</p>
                  <p className="text-[10px] text-emerald-600 font-bold">4.9 ★</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Recent Orders Feed per PRD Section 67 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-100 gap-2">
          <div>
            <h2 className="font-heading font-black text-xl text-stone-900">
              Live Incoming Orders ({orders.length})
            </h2>
            <p className="text-xs text-stone-500">Live order queue synced with kitchen stations</p>
          </div>

          <Link
            href="/admin/orders"
            className="text-xs font-bold text-brand-orange hover:underline flex items-center space-x-1"
          >
            <span>Open Full Orders Manager</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 6).map((order) => (
                <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                  <td className="py-3 font-mono font-extrabold text-stone-900">
                    #{order.orderNumber}
                  </td>
                  <td className="py-3">
                    <p className="font-bold text-stone-900">{order.customerName}</p>
                    <p className="text-[10px] text-stone-400">{order.customerPhone}</p>
                  </td>
                  <td className="py-3">
                    <p className="font-semibold text-stone-800">
                      {order.items.map((i) => `${i.name} (x${i.quantity})`).join(', ')}
                    </p>
                  </td>
                  <td className="py-3 font-extrabold text-stone-900">
                    {formatPrice(order.total)}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {order.paymentMethod} • {order.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3">
                    <select
                      value={order.orderStatus}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className={`text-xs font-bold rounded-lg px-2 py-1 border cursor-pointer ${
                        order.orderStatus === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : order.orderStatus === 'Out for Delivery'
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : order.orderStatus === 'Preparing'
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : 'bg-orange-50 text-brand-orange border-orange-300'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/track-order/${order.id}`}
                      target="_blank"
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-brand-orange hover:text-white text-stone-700 inline-block transition-colors"
                      title="View live tracker"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
