'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Plus, Minus, Flame, Sparkles, Clock } from 'lucide-react';
import { Product } from '@/lib/types';
import { VegBadge } from './VegBadge';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    items,
    addToCart,
    updateQuantity,
    openCustomizationModal,
  } = useCart();

  // Find if this product is in cart (any variation)
  const cartItemsForProduct = items.filter((item) => item.productId === product.id);
  const totalQuantityInCart = cartItemsForProduct.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // If has sizes or addons, open customization modal
    if ((product.sizes && product.sizes.length > 0) || (product.addons && product.addons.length > 0)) {
      openCustomizationModal(product);
    } else {
      addToCart(product);
    }
  };

  const handleQuantityAdjust = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (cartItemsForProduct.length === 1) {
      updateQuantity(cartItemsForProduct[0].id, delta);
    } else if (cartItemsForProduct.length > 1) {
      // If multiple customized variants in cart, open modal or adjust first
      updateQuantity(cartItemsForProduct[0].id, delta);
    } else if (delta > 0) {
      handleAddClick(e);
    }
  };

  const discountPercent =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : null;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col overflow-hidden relative">
      {/* Clickable Image Section */}
      <Link
        href={`/product/${product.slug}`}
        className="relative h-48 sm:h-52 w-full overflow-hidden bg-stone-100 block"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isBestseller && (
            <span className="bg-gradient-to-r from-amber-500 to-brand-orange text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-md shadow-sm flex items-center space-x-1">
              <Flame className="w-3 h-3 fill-current" />
              <span>BESTSELLER</span>
            </span>
          )}
          {product.isNew && (
            <span className="bg-emerald-600 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-md shadow-sm">
              NEW
            </span>
          )}
        </div>

        {discountPercent && (
          <div className="absolute top-2.5 right-2.5 bg-brand-red text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm">
            {discountPercent}% OFF
          </div>
        )}

        {/* Preparation time badge */}
        <div className="absolute bottom-2 left-2.5 flex items-center space-x-1 text-[11px] font-semibold text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md">
          <Clock className="w-3 h-3 text-amber-400" />
          <span>{product.prepTime || '20 mins'}</span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Header Row: Veg Icon + Rating */}
          <div className="flex items-center justify-between mb-1.5">
            <VegBadge isVeg={product.isVeg} size="sm" showLabel />
            <div className="flex items-center space-x-1 text-xs font-bold text-stone-800 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded-md">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[10px] text-stone-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-heading font-bold text-base text-brand-dark group-hover:text-brand-orange transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs text-brand-gray-500 line-clamp-2 mt-1 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-baseline space-x-1.5">
            <span className="text-base sm:text-lg font-heading font-extrabold text-brand-dark">
              {formatPrice(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-stone-400 line-through font-medium">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Add / Quantity Button */}
          {totalQuantityInCart > 0 ? (
            <div className="flex items-center space-x-1.5 bg-brand-orange text-white rounded-xl p-1 shadow-md animate-scale">
              <button
                onClick={(e) => handleQuantityAdjust(e, -1)}
                className="w-7 h-7 rounded-lg bg-black/20 hover:bg-black/40 flex items-center justify-center transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-extrabold px-1.5">
                {totalQuantityInCart}
              </span>
              <button
                onClick={(e) => handleQuantityAdjust(e, 1)}
                className="w-7 h-7 rounded-lg bg-black/20 hover:bg-black/40 flex items-center justify-center transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddClick}
              className="bg-brand-cream border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-heading font-extrabold text-xs px-4 py-2 rounded-xl transition-all duration-200 shadow-sm active:scale-95 flex items-center space-x-1 group/btn"
            >
              <span>ADD</span>
              <Plus className="w-3.5 h-3.5 group-hover/btn:rotate-90 transition-transform duration-200" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
