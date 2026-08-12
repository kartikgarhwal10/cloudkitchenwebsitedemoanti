'use client';

import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, MapPin, Clock, Phone, Mail, IndianRupee, ShieldCheck } from 'lucide-react';
import { initialSettings } from '@/lib/data/seed-data';
import { BusinessSettings } from '@/lib/types';
import { useToast } from '@/context/toast-context';

export default function AdminSettingsPage() {
  const { success } = useToast();
  const [settings, setSettings] = useState<BusinessSettings>(initialSettings);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    success('Kitchen configuration and delivery rules saved!');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
          Kitchen & Business Settings
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Manage cloud kitchen operating hours, delivery thresholds, tax rates, and support hotline.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Brand Settings */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
          <h2 className="font-heading font-bold text-lg text-stone-900 pb-2 border-b border-stone-100">
            Brand Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Kitchen Name
              </label>
              <input
                type="text"
                value={settings.kitchenName}
                onChange={(e) => setSettings({ ...settings, kitchenName: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Brand Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Customer Support Phone
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                WhatsApp Order Number
              </label>
              <input
                type="text"
                value={settings.whatsapp}
                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>
          </div>
        </div>

        {/* Operational & Delivery Rules per PRD Section 75 & 76 */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
          <h2 className="font-heading font-bold text-lg text-stone-900 pb-2 border-b border-stone-100">
            Delivery & Operational Rules
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Opening Time
              </label>
              <input
                type="text"
                value={settings.openingTime}
                onChange={(e) => setSettings({ ...settings, openingTime: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Closing Time
              </label>
              <input
                type="text"
                value={settings.closingTime}
                onChange={(e) => setSettings({ ...settings, closingTime: e.target.value })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Standard Delivery Charge (₹)
              </label>
              <input
                type="number"
                value={settings.deliveryFee}
                onChange={(e) => setSettings({ ...settings, deliveryFee: Number(e.target.value) })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                Free Delivery Threshold (₹)
              </label>
              <input
                type="number"
                value={settings.freeDeliveryThreshold}
                onChange={(e) => setSettings({ ...settings, freeDeliveryThreshold: Number(e.target.value) })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-600 mb-1">
                GST Tax Rate (%)
              </label>
              <input
                type="number"
                value={settings.taxRatePercent}
                onChange={(e) => setSettings({ ...settings, taxRatePercent: Number(e.target.value) })}
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50"
              />
            </div>

            <div className="flex items-center space-x-3 pt-6">
              <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.codEnabled}
                  onChange={(e) => setSettings({ ...settings, codEnabled: e.target.checked })}
                  className="rounded text-brand-orange w-4 h-4"
                />
                <span>Enable Cash on Delivery (COD)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-brand-orange hover:bg-brand-orangeHover text-white font-heading font-black text-sm px-8 py-3.5 rounded-2xl shadow flex items-center space-x-2 transition-transform active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>SAVE KITCHEN SETTINGS</span>
          </button>
        </div>
      </form>
    </div>
  );
}
