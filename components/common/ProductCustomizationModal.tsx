'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Plus, Check, Sparkles, ChefHat } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { Product, ProductSize, ProductAddon } from '@/lib/types';
import { VegBadge } from './VegBadge';
import { formatPrice } from '@/lib/utils';

export function ProductCustomizationModal() {
  const {
    selectedProductForCustomization,
    closeCustomizationModal,
    addToCart,
  } = useCart();

  const product = selectedProductForCustomization;

  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(undefined);
  const [selectedAddons, setSelectedAddons] = useState<ProductAddon[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Initialize defaults on product change
  useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize(undefined);
      }
      setSelectedAddons([]);
      setSpecialInstructions('');
    }
  }, [product]);

  if (!product) return null;

  const basePrice = product.discountPrice || product.price;
  const sizePrice = selectedSize?.priceDelta || 0;
  const addonsPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const calculatedTotal = basePrice + sizePrice + addonsPrice;

  const toggleAddon = (addon: ProductAddon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleConfirmAddToCart = () => {
    addToCart(product, selectedSize, selectedAddons, specialInstructions);
    closeCustomizationModal();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-floating max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden animate-slide-up border border-stone-200">
        {/* Header Image and Dismiss */}
        <div className="relative h-44 sm:h-52 w-full shrink-0 bg-stone-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover opacity-90"
            sizes="(max-width: 768px) 100vw, 500px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Dismiss button */}
          <button
            onClick={closeCustomizationModal}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors"
            aria-label="Close customization modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title on Image */}
          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <div className="flex items-center space-x-2 mb-1">
              <VegBadge isVeg={product.isVeg} size="sm" showLabel />
              {product.spiceLevel && (
                <span className="text-[11px] font-semibold bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-white">
                  🌶️ {product.spiceLevel}
                </span>
              )}
            </div>
            <h3 className="text-xl font-heading font-extrabold text-white leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-white/80 font-medium line-clamp-1 mt-0.5">
              {product.description}
            </p>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 overflow-y-auto space-y-6 divide-y divide-stone-100 flex-1">
          {/* Sizes Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">
                  Choose Portion Size
                </h4>
                <span className="text-xs font-semibold text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-full">
                  Required
                </span>
              </div>

              <div className="space-y-2">
                {product.sizes.map((sz) => {
                  const isChecked = selectedSize?.id === sz.id;
                  return (
                    <label
                      key={sz.id}
                      onClick={() => setSelectedSize(sz)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                        isChecked
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-dark font-bold'
                          : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isChecked ? 'border-brand-orange' : 'border-stone-300'
                          }`}
                        >
                          {isChecked && <div className="w-2.5 h-2.5 rounded-full bg-brand-orange" />}
                        </div>
                        <span className="text-sm">{sz.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-brand-dark">
                        {sz.priceDelta > 0 ? `+${formatPrice(sz.priceDelta)}` : 'Standard'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons Selection */}
          {product.addons && product.addons.length > 0 && (
            <div className="pt-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">
                  Add Extra Deliciousness
                </h4>
                <span className="text-xs text-brand-gray-500 font-medium">Optional</span>
              </div>

              <div className="space-y-2">
                {product.addons.map((addon) => {
                  const isChecked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <label
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                        isChecked
                          ? 'border-emerald-600 bg-emerald-50 text-brand-dark font-bold'
                          : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                            isChecked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm">{addon.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-emerald-700">
                        +{formatPrice(addon.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Cooking Instructions */}
          <div className="pt-5">
            <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">
              Kitchen Instructions
            </h4>
            <input
              type="text"
              placeholder="e.g. Less spicy, extra onions, no coriander, keep gravy separate..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-orange bg-stone-50"
            />
          </div>
        </div>

        {/* Modal Bottom Action Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between shrink-0">
          <div>
            <p className="text-xs text-brand-gray-500 font-medium leading-none">Total Item Price</p>
            <p className="text-xl font-heading font-extrabold text-brand-dark mt-1">
              {formatPrice(calculatedTotal)}
            </p>
          </div>

          <button
            onClick={handleConfirmAddToCart}
            className="bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md flex items-center space-x-2 active:scale-95 transition-all"
          >
            <span>ADD ITEM</span>
            <span>•</span>
            <span>{formatPrice(calculatedTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
