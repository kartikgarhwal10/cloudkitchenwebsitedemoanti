'use client';

import React, { useState } from 'react';
import { Tag, Plus, Edit2, Trash2, CheckCircle2, Percent, IndianRupee } from 'lucide-react';
import { initialCoupons } from '@/lib/data/seed-data';
import { Coupon } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/context/toast-context';

export default function AdminCouponsPage() {
  const { success } = useToast();
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState<Partial<Coupon>>({
    code: '',
    description: '',
    discountType: 'fixed',
    discountValue: 100,
    minOrder: 499,
    expiryDate: '2026-12-31',
    isActive: true,
  });

  const handleOpenAdd = () => {
    setFormData({
      code: '',
      description: '',
      discountType: 'fixed',
      discountValue: 100,
      minOrder: 499,
      expiryDate: '2026-12-31',
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newCoupon: Coupon = {
      code: formData.code!.toUpperCase(),
      description: formData.description || '',
      discountType: formData.discountType as any,
      discountValue: Number(formData.discountValue),
      minOrder: Number(formData.minOrder),
      expiryDate: formData.expiryDate || '2026-12-31',
      isActive: true,
    };

    setCoupons((prev) => [newCoupon, ...prev]);
    success(`Promo voucher "${newCoupon.code}" created!`);
    setIsModalOpen(false);
  };

  const handleDelete = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    success(`Coupon "${code}" deleted`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
            Coupon & Discount Rules
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Configure promotional promo codes, percent-off deals, and minimum basket rules.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-5 py-3 rounded-2xl shadow flex items-center space-x-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>CREATE COUPON</span>
        </button>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((c) => (
          <div
            key={c.code}
            className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-black text-sm bg-orange-50 border border-brand-orange/40 text-brand-orange px-3 py-1 rounded-xl">
                  {c.code}
                </span>
                <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  Active
                </span>
              </div>

              <h3 className="font-heading font-bold text-base text-stone-900 mt-1">
                {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `Flat ₹${c.discountValue} OFF`}
              </h3>
              <p className="text-xs text-stone-500 mt-1">{c.description}</p>
            </div>

            <div className="mt-6 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
              <span>Min. Order: ₹{c.minOrder}</span>
              <button
                onClick={() => handleDelete(c.code)}
                className="text-rose-600 font-bold hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-floating max-w-md w-full p-6 sm:p-8 border border-stone-200 space-y-4">
            <h3 className="font-heading font-black text-lg text-stone-900">Create New Coupon</h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MONSOON50"
                  value={formData.code || ''}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full px-3.5 py-2.5 text-xs uppercase font-bold rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Type</label>
                  <select
                    value={formData.discountType}
                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                  >
                    <option value="fixed">Fixed Flat Amount (₹)</option>
                    <option value="percentage">Percentage (%)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Value *</label>
                  <input
                    type="number"
                    required
                    value={formData.discountValue || 0}
                    onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Minimum Order Basket (₹)</label>
                <input
                  type="number"
                  value={formData.minOrder || 0}
                  onChange={(e) => setFormData({ ...formData, minOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Flat ₹100 off on festive orders"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-stone-100 text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-brand-orange text-white"
                >
                  Publish Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
