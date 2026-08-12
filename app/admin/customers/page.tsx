'use client';

import React, { useState } from 'react';
import { Users, Search, Phone, Mail, ShoppingBag, IndianRupee, Star } from 'lucide-react';
import { initialCustomers } from '@/lib/data/seed-data';
import { formatPrice } from '@/lib/utils';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
          Customer Accounts & Loyalty
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Track repeat diners, total ordering lifetime values, and contact channels.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-sm">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search customers by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs sm:text-sm bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Email</th>
                <th className="p-4">Total Orders</th>
                <th className="p-4">Lifetime Spend</th>
                <th className="p-4">Last Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-bold text-stone-900 flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-brand-orange/10 text-brand-orange font-black flex items-center justify-center text-xs">
                      {c.name[0]}
                    </div>
                    <span>{c.name}</span>
                  </td>
                  <td className="p-4 text-stone-700">{c.phone}</td>
                  <td className="p-4 text-stone-500">{c.email}</td>
                  <td className="p-4 font-extrabold text-stone-900">{c.totalOrders} Orders</td>
                  <td className="p-4 font-heading font-black text-brand-orange text-sm">
                    {formatPrice(c.totalSpent)}
                  </td>
                  <td className="p-4 text-stone-500">{c.lastOrderDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
