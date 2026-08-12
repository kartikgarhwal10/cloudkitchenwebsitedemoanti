'use client';

import React, { useState } from 'react';
import { MessageSquare, Send, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { generateWhatsAppOrderMessage } from '@/lib/utils';

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, total } = useCart();
  const whatsappNumber = '919829012345'; // Jaipur Kitchen Demo Number

  const handleSendOrder = () => {
    let text = '';
    if (items.length > 0) {
      text = generateWhatsAppOrderMessage('Urban Tadka Kitchen', items, total);
    } else {
      text = encodeURIComponent(
        'Hello Urban Tadka Kitchen, I would like to see your daily specials and place a fresh order!'
      );
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-20 md:bottom-8 left-4 md:left-8 z-40">
      {isOpen && (
        <div className="mb-3 bg-white rounded-2xl p-4 shadow-floating border border-stone-200 max-w-xs w-72 animate-slide-up">
          <div className="flex items-center justify-between pb-2 border-b border-stone-100">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-brand-dark">Kitchen WhatsApp Support</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-brand-dark p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-brand-gray-600 mt-2">
            Need custom spices, quick ordering, or party catering help? Chat with our chef live!
          </p>

          {items.length > 0 && (
            <div className="mt-2.5 p-2 bg-stone-50 rounded-xl text-[11px] text-brand-gray-700 flex items-center justify-between border border-stone-200/60">
              <span className="flex items-center">
                <ShoppingBag className="w-3.5 h-3.5 mr-1 text-brand-orange" />
                {items.length} items in cart
              </span>
              <span className="font-bold text-brand-dark">₹{total}</span>
            </div>
          )}

          <button
            onClick={handleSendOrder}
            className="mt-3 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl shadow flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{items.length > 0 ? 'Send Cart to WhatsApp' : 'Chat with Chef on WhatsApp'}</span>
          </button>
        </div>
      )}

      {/* Trigger floating pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 md:px-4 md:py-3 rounded-full shadow-floating flex items-center space-x-2 transition-all hover:scale-105 active:scale-95 group"
        aria-label="Order on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-current group-hover:rotate-12 transition-transform" />
        <span className="hidden md:inline-block text-xs font-bold">Order on WhatsApp</span>
      </button>
    </div>
  );
}
