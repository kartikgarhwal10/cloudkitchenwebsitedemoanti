import React from 'react';
import { Utensils, ShoppingBag, ChefHat, Bike, ArrowRight } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Utensils,
      title: 'Choose Your Food',
      description: 'Explore our rich menu of royal dum biryanis, slow-cooked curries, breads & drinks.',
      accent: 'from-orange-500 to-amber-500',
    },
    {
      number: '02',
      icon: ShoppingBag,
      title: 'Place Your Order',
      description: 'Customize portion sizes, add extra gravy or toppings, apply coupon codes & pay securely.',
      accent: 'from-amber-500 to-red-500',
    },
    {
      number: '03',
      icon: ChefHat,
      title: 'Chef Prepares Fresh',
      description: 'Our certified master chefs cook your food fresh to order in our sanitized hygienic cloud kitchen.',
      accent: 'from-red-500 to-rose-600',
    },
    {
      number: '04',
      icon: Bike,
      title: 'Hot Doorstep Delivery',
      description: 'Delivered in thermal-sealed insulated packages in 30–45 mins straight to your door.',
      accent: 'from-emerald-500 to-teal-600',
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
            <span>Simple & Fast Process</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
            How It Works
          </h2>
          <p className="text-sm text-brand-gray-600 mt-2">
            From craving to piping-hot enjoyment in four effortless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-brand-cream rounded-3xl p-6 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.accent} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-heading font-black text-3xl text-stone-300 group-hover:text-brand-orange transition-colors">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-extrabold text-lg text-brand-dark mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-brand-gray-500 font-medium leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
