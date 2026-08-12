import React from 'react';
import { ShieldCheck, Sparkles, Clock, LockKeyhole, HeartHandshake, ChefHat } from 'lucide-react';

export function WhyChooseUs() {
  const features = [
    {
      icon: Sparkles,
      title: '100% Fresh Ingredients',
      description:
        'Farm-fresh vegetables, pure Malai paneer, and authentic hand-ground spices with zero artificial colors or preservatives.',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      icon: ShieldCheck,
      title: 'Strictly Hygienic Kitchen',
      description:
        'Prepared in an FSSAI certified sanitized kitchen with temperature checks, triple-layered packaging, and safety tamper seals.',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      icon: Clock,
      title: '30–45 Mins Express Delivery',
      description:
        'Hot, thermal-insulated bags ensure your food reaches your dining table piping hot, aromatic, and fresh.',
      bgColor: 'bg-orange-50',
      iconColor: 'text-brand-orange',
    },
    {
      icon: LockKeyhole,
      title: '100% Secure Payments',
      description:
        'Pay smoothly via UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, or Cash on Delivery.',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
  ];

  return (
    <section className="py-16 bg-brand-cream border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
            <ChefHat className="w-4 h-4" />
            <span>The Urban Tadka Promise</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
            Why Customers Choose Us
          </h2>
          <p className="text-sm text-brand-gray-600 mt-2">
            We cook every single meal with the care, purity, and passion of a home kitchen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${feat.bgColor} ${feat.iconColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-extrabold text-lg text-brand-dark mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-brand-gray-500 leading-relaxed font-medium">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
