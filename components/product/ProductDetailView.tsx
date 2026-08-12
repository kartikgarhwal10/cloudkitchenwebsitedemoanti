'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  Plus,
  Minus,
  Clock,
  Flame,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Heart,
  ChevronRight,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Product, ProductSize, ProductAddon } from '@/lib/types';
import { VegBadge } from '@/components/common/VegBadge';
import { ProductCard } from '@/components/common/ProductCard';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/context/toast-context';
import { formatPrice } from '@/lib/utils';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { success } = useToast();

  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined
  );
  const [selectedAddons, setSelectedAddons] = useState<ProductAddon[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');

  const basePrice = product.discountPrice || product.price;
  const sizeDelta = selectedSize?.priceDelta || 0;
  const addonsDelta = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = basePrice + sizeDelta + addonsDelta;
  const grandTotal = unitPrice * quantity;

  const toggleAddon = (addon: ProductAddon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedAddons, specialInstructions);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Order ${product.name} from Urban Tadka Kitchen!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard?.writeText(window.location.href);
      success('Product link copied to clipboard!');
    }
  };

  return (
    <div className="py-6 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-brand-gray-500 mb-6">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-400" />
          <Link href="/menu" className="hover:text-brand-orange transition-colors">
            Menu
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-400" />
          <Link
            href={`/menu/${product.categoryId.replace('cat-', '')}`}
            className="hover:text-brand-orange transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-400" />
          <span className="text-brand-dark font-bold truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Main Product Layout: Large Image (Left) | Product Information (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-stone-200 shadow-card">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-80 sm:h-96 lg:h-[460px] w-full rounded-3xl overflow-hidden bg-stone-100 shadow-inner">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isBestseller && (
                  <span className="bg-brand-orange text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center space-x-1">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    <span>BESTSELLER</span>
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-emerald-600 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    NEW LAUNCH
                  </span>
                )}
              </div>

              <button
                onClick={handleShare}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-brand-dark p-2.5 rounded-full shadow-md backdrop-blur-sm transition-transform active:scale-95"
                title="Share dish"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Specs Highlight Bar */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-brand-cream rounded-2xl p-3 border border-stone-200/80">
                <Clock className="w-4 h-4 text-brand-orange mx-auto mb-1" />
                <p className="text-[10px] text-stone-500 font-bold uppercase">Prep Time</p>
                <p className="text-xs font-extrabold text-brand-dark">{product.prepTime}</p>
              </div>

              <div className="bg-brand-cream rounded-2xl p-3 border border-stone-200/80">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <p className="text-[10px] text-stone-500 font-bold uppercase">Portion</p>
                <p className="text-xs font-extrabold text-brand-dark">{product.servingInfo}</p>
              </div>

              <div className="bg-brand-cream rounded-2xl p-3 border border-stone-200/80">
                <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                <p className="text-[10px] text-stone-500 font-bold uppercase">Spice</p>
                <p className="text-xs font-extrabold text-brand-dark">
                  {product.spiceLevel || 'Mild'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Information, Customization & Buying Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Veg Badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <VegBadge isVeg={product.isVeg} size="md" showLabel />
                  <span className="text-xs text-brand-gray-400">•</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    {product.categoryName}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full text-xs font-bold text-stone-800">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-stone-400">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-brand-dark tracking-tight leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm text-brand-gray-600 mt-2 leading-relaxed font-normal">
                  {product.description}
                </p>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline space-x-3 pt-2">
                <span className="text-3xl font-heading font-black text-brand-dark">
                  {formatPrice(unitPrice)}
                </span>
                {product.discountPrice && (
                  <span className="text-base text-stone-400 line-through font-semibold">
                    {formatPrice(product.price + sizeDelta + addonsDelta)}
                  </span>
                )}
                {product.discountPrice && (
                  <span className="text-xs font-extrabold bg-brand-red/10 text-brand-red px-2 py-0.5 rounded-md">
                    SAVE {formatPrice(product.price - product.discountPrice)}
                  </span>
                )}
              </div>

              {/* Portion Sizes Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                    Select Size
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {product.sizes.map((sz) => {
                      const isSelected = selectedSize?.id === sz.id;
                      return (
                        <button
                          key={sz.id}
                          onClick={() => setSelectedSize(sz)}
                          className={`p-3 rounded-2xl border-2 text-left transition-all ${
                            isSelected
                              ? 'border-brand-orange bg-brand-orange/5 font-bold text-brand-dark shadow-xs'
                              : 'border-stone-200 hover:border-stone-300 text-brand-gray-700'
                          }`}
                        >
                          <p className="text-xs">{sz.name}</p>
                          <p className="text-xs font-extrabold text-brand-orange mt-0.5">
                            {sz.priceDelta > 0 ? `+${formatPrice(sz.priceDelta)}` : 'Standard'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Addons Selector */}
              {product.addons && product.addons.length > 0 && (
                <div className="pt-3 border-t border-stone-100 space-y-2">
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                    Customize Add-ons
                  </h4>
                  <div className="space-y-1.5">
                    {product.addons.map((addon) => {
                      const isChecked = selectedAddons.some((a) => a.id === addon.id);
                      return (
                        <label
                          key={addon.id}
                          onClick={() => toggleAddon(addon)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer text-xs font-semibold transition-all ${
                            isChecked
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                              : 'border-stone-200 hover:border-stone-300 text-stone-700'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <CheckCircle2 className="w-3 h-3" />}
                            </div>
                            <span>{addon.name}</span>
                          </div>
                          <span className="font-bold text-emerald-700">+{formatPrice(addon.price)}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Ingredients Tags */}
              <div className="pt-3 border-t border-stone-100">
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                  Key Ingredients & Spices
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-stone-100 text-stone-700 px-2.5 py-1 rounded-lg font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buying Action Box */}
            <div className="pt-6 border-t border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-brand-gray-500 font-medium leading-none">Total Amount</p>
                  <p className="text-2xl font-heading font-black text-brand-dark mt-1">
                    {formatPrice(grandTotal)}
                  </p>
                </div>

                {/* Quantity Counter */}
                <div className="flex items-center space-x-3 bg-stone-100 p-1.5 rounded-2xl border border-stone-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-xl bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-extrabold text-brand-dark w-6 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-xl bg-white text-brand-dark flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors shadow-xs"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-brand-cream border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-heading font-black text-sm py-4 rounded-2xl shadow-sm transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>ADD TO CART</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-black text-sm py-4 rounded-2xl shadow-floating hover:shadow-glow transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95"
                >
                  <span>BUY NOW</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Dishes / Cross-sell section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-heading font-black text-2xl text-brand-dark">
                  Pairs Deliciously With
                </h3>
                <p className="text-xs text-brand-gray-500 mt-0.5">
                  Customers often order these dishes together
                </p>
              </div>
              <Link
                href="/menu"
                className="text-xs font-bold text-brand-orange hover:underline flex items-center space-x-1"
              >
                <span>View Full Menu</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
