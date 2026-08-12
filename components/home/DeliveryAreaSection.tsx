'use client';

import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, AlertCircle, Clock, Truck } from 'lucide-react';

export function DeliveryAreaSection() {
  const [pincodeInput, setPincodeInput] = useState('');
  const [checkResult, setCheckResult] = useState<{
    status: 'success' | 'fail' | null;
    message: string;
  }>({ status: null, message: '' });

  const serviceableAreas = [
    { name: 'Vaishali Nagar', time: '25-35 mins', active: true },
    { name: 'Mansarovar', time: '30-40 mins', active: true },
    { name: 'C-Scheme', time: '30-40 mins', active: true },
    { name: 'Malviya Nagar', time: '35-45 mins', active: true },
    { name: 'Raja Park', time: '35-45 mins', active: true },
    { name: 'Civil Lines', time: '25-35 mins', active: true },
    { name: 'Jagatpura', time: '40-45 mins', active: true },
    { name: 'Tonk Road', time: '30-40 mins', active: true },
  ];

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const query = pincodeInput.trim().toLowerCase();
    if (!query) return;

    const matched =
      serviceableAreas.some((a) => a.name.toLowerCase().includes(query)) ||
      ['302021', '302020', '302001', '302017', '302004', '302006'].includes(query);

    if (matched) {
      setCheckResult({
        status: 'success',
        message: '🎉 Yes! We deliver lightning fast to your location within 30–45 mins.',
      });
    } else {
      setCheckResult({
        status: 'fail',
        message: 'We are expanding soon to your area! You can still order via WhatsApp for bulk catering.',
      });
    }
  };

  return (
    <section className="py-16 bg-brand-cream border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl border border-white/10">
          {/* Subtle map gradient grid */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FF5200_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-orange/20 text-brand-orange px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Truck className="w-3.5 h-3.5" />
                <span>Express Service Radius</span>
              </div>

              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
                We Deliver Fresh & Hot Near You
              </h2>

              <p className="text-sm text-brand-gray-400 max-w-md leading-relaxed">
                Our delivery fleet is equipped with heated, insulated bags to ensure food arrives steaming hot in under 45 minutes across Jaipur.
              </p>

              {/* Area check input */}
              <form onSubmit={handleCheck} className="pt-2 max-w-md">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-brand-orange absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Enter area name or Pincode (e.g. Vaishali Nagar, 302021)"
                      value={pincodeInput}
                      onChange={(e) => setPincodeInput(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs px-5 py-3 rounded-xl shadow transition-colors shrink-0"
                  >
                    CHECK
                  </button>
                </div>

                {checkResult.status && (
                  <div
                    className={`mt-3 p-3 rounded-xl text-xs font-semibold flex items-center space-x-2 ${
                      checkResult.status === 'success'
                        ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-700'
                        : 'bg-rose-900/80 text-rose-300 border border-rose-700'
                    }`}
                  >
                    {checkResult.status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{checkResult.message}</span>
                  </div>
                )}
              </form>
            </div>

            {/* Active Delivery Hubs Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-2 gap-3">
              {serviceableAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 p-3.5 rounded-2xl transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                        {area.name}
                      </p>
                      <p className="text-[10px] text-brand-gray-400 mt-0.5 flex items-center">
                        <Clock className="w-3 h-3 mr-1 text-amber-400" />
                        {area.time}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
