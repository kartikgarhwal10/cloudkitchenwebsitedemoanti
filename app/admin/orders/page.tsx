'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Bike,
  X,
  Phone,
  MapPin,
  Flame,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useOrders } from '@/context/order-context';
import { Order, OrderStatus } from '@/lib/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { VegBadge } from '@/components/common/VegBadge';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrderForModal, setSelectedOrderForModal] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerPhone.includes(searchTerm) ||
      order.deliveryAddress.area.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || order.orderStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
            Order Management
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Real-time kitchen ticketing, dispatching, and rider tracking.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Order #, Customer Name, Phone, or Delivery Area..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs sm:text-sm bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {[
            'all',
            'Pending',
            'Confirmed',
            'Preparing',
            'Out for Delivery',
            'Delivered',
            'Cancelled',
          ].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-brand-dark text-white'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              {st === 'all' ? 'All Orders' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Order Ref</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Dishes & Quantity</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Live Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-stone-500 font-medium">
                    No orders matching the selected filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-4 font-mono font-extrabold text-stone-900">
                      #{order.orderNumber}
                    </td>

                    <td className="p-4">
                      <p className="font-bold text-stone-900">{order.customerName}</p>
                      <p className="text-[10px] text-stone-500">{order.customerPhone}</p>
                      <p className="text-[10px] text-stone-400 truncate max-w-[140px]">
                        {order.deliveryAddress.area}
                      </p>
                    </td>

                    <td className="p-4 max-w-xs">
                      <div className="space-y-1">
                        {order.items.map((i, idx) => (
                          <p key={idx} className="font-semibold text-stone-800 truncate">
                            • {i.name} (x{i.quantity})
                          </p>
                        ))}
                      </div>
                    </td>

                    <td className="p-4 font-heading font-black text-stone-900 text-sm">
                      {formatPrice(order.total)}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          order.paymentStatus === 'Paid'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {order.paymentMethod} • {order.paymentStatus}
                      </span>
                    </td>

                    <td className="p-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`text-xs font-bold rounded-xl px-2.5 py-1.5 border cursor-pointer ${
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

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedOrderForModal(order)}
                        className="px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs"
                      >
                        Details
                      </button>

                      <Link
                        href={`/track-order/${order.id}`}
                        target="_blank"
                        className="p-1.5 rounded-lg bg-brand-orange text-white inline-block hover:bg-brand-orangeHover shadow-xs"
                        title="Open live customer tracker"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Order Detail Modal per PRD Section 71 */}
      {selectedOrderForModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-floating max-w-xl w-full p-6 sm:p-8 border border-stone-200 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div>
                <h3 className="font-heading font-black text-xl text-stone-900">
                  Order #{selectedOrderForModal.orderNumber}
                </h3>
                <p className="text-xs text-stone-500">Placed on {formatDate(selectedOrderForModal.createdAt)}</p>
              </div>
              <button
                onClick={() => setSelectedOrderForModal(null)}
                className="p-2 text-stone-400 hover:text-stone-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer & Address details */}
            <div className="grid grid-cols-2 gap-4 bg-stone-50 p-4 rounded-2xl text-xs">
              <div>
                <p className="font-bold text-stone-400 uppercase tracking-wider">Customer</p>
                <p className="font-bold text-stone-900 text-sm mt-0.5">
                  {selectedOrderForModal.customerName}
                </p>
                <p className="text-stone-600 mt-0.5">{selectedOrderForModal.customerPhone}</p>
                <p className="text-stone-600">{selectedOrderForModal.customerEmail}</p>
              </div>

              <div>
                <p className="font-bold text-stone-400 uppercase tracking-wider">Delivery Location</p>
                <p className="text-stone-800 font-semibold mt-0.5">
                  {selectedOrderForModal.deliveryAddress.houseFlat}, {selectedOrderForModal.deliveryAddress.street}
                </p>
                <p className="text-stone-600">
                  {selectedOrderForModal.deliveryAddress.area}, Jaipur -{' '}
                  {selectedOrderForModal.deliveryAddress.pincode}
                </p>
              </div>
            </div>

            {/* Dishes */}
            <div className="space-y-2">
              <p className="font-bold text-xs uppercase tracking-wider text-stone-400">
                Itemized Dishes
              </p>
              <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl p-3">
                {selectedOrderForModal.items.map((it, idx) => (
                  <div key={idx} className="py-2 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <VegBadge isVeg={it.isVeg} size="sm" />
                      <span className="font-bold text-stone-900">{it.name}</span>
                      <span className="text-stone-400 font-bold">x{it.quantity}</span>
                    </div>
                    <span className="font-extrabold text-stone-900">
                      {formatPrice(it.unitPrice * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total breakdown */}
            <div className="bg-stone-50 p-4 rounded-2xl space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(selectedOrderForModal.subtotal)}</span>
              </div>
              {selectedOrderForModal.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-{formatPrice(selectedOrderForModal.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>
                  {selectedOrderForModal.deliveryFee === 0 ? 'FREE' : formatPrice(selectedOrderForModal.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>{formatPrice(selectedOrderForModal.tax)}</span>
              </div>
              <div className="flex justify-between text-base font-heading font-black text-stone-900 border-t border-stone-200 pt-2">
                <span>Grand Total</span>
                <span className="text-brand-orange">{formatPrice(selectedOrderForModal.total)}</span>
              </div>
            </div>

            {/* Status change actions */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setSelectedOrderForModal(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-700"
              >
                Close
              </button>
              <button
                onClick={() => {
                  updateOrderStatus(selectedOrderForModal.id, 'Delivered');
                  setSelectedOrderForModal(null);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow"
              >
                Mark as Delivered
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
