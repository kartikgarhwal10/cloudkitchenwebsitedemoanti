import React from 'react';
import Link from 'next/link';
import { UtensilsCrossed, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 rounded-full bg-orange-100 text-brand-orange flex items-center justify-center text-5xl mb-6 shadow-inner animate-bounce">
        🍲
      </div>

      <span className="text-xs uppercase font-extrabold tracking-widest text-brand-orange bg-brand-orange/10 px-3.5 py-1 rounded-full mb-3">
        Error 404
      </span>

      <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
        Oops! This Dish Isn't Here.
      </h1>

      <p className="text-sm text-brand-gray-500 max-w-sm mt-2 mb-8">
        The page or recipe you are looking for doesn't exist or has moved to our kitchen menu.
      </p>

      <Link
        href="/"
        className="bg-gradient-to-r from-brand-orange to-brand-red text-white font-heading font-black text-sm px-8 py-3.5 rounded-full shadow-floating hover:shadow-glow transition-all active:scale-95 flex items-center space-x-2"
      >
        <span>BACK TO HOME</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
