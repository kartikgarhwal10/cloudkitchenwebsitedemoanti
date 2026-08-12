'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What areas in Jaipur do you deliver to?',
      a: 'We currently deliver across Vaishali Nagar, Mansarovar, C-Scheme, Malviya Nagar, Raja Park, Civil Lines, Jagatpura, and Tonk Road with an average delivery turnaround time of 30–45 minutes.',
    },
    {
      q: 'How long does food delivery usually take?',
      a: 'Our average delivery time is 30 to 45 minutes from the moment you place the order. We prepare every meal fresh to order, pack it in thermal bags, and dispatch with express riders.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major UPI apps (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking, and Cash on Delivery (COD).',
    },
    {
      q: 'Is the food freshly prepared after I order?',
      a: 'Yes, 100%! We never serve pre-cooked or frozen curries. Every single dish is prepared live by our chefs upon receiving your order ticket in our sanitized kitchen.',
    },
    {
      q: 'Do you offer pure vegetarian options?',
      a: 'Absolutely. We have dedicated vegetarian preparation counters, separate cookware, and clear green FSSAI vegetarian badges on our menu.',
    },
    {
      q: 'How can I track my live order?',
      a: 'Once your order is confirmed, you will receive a tracking link where you can watch live 5-step kitchen updates (Order Placed → Confirmed → Preparing → Out for Delivery → Delivered).',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white border-b border-stone-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-brand-gray-600 mt-2">
            Everything you need to know about our cloud kitchen, ordering, and delivery.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-stone-200 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 text-left bg-brand-cream hover:bg-stone-100 flex items-center justify-between transition-colors"
                >
                  <span className="font-heading font-bold text-base text-brand-dark pr-4">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-brand-orange text-white border-brand-orange' : 'text-stone-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="p-5 bg-white text-sm text-brand-gray-600 leading-relaxed border-t border-stone-200 animate-slide-up">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
