'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Sparkles,
  Flame,
  Star,
  Tag,
  ArrowUpDown,
  UtensilsCrossed,
} from 'lucide-react';
import { Category, Product } from '@/lib/types';
import { ProductCard } from '@/components/common/ProductCard';
import { VegBadge } from '@/components/common/VegBadge';

interface MenuExplorerProps {
  initialCategories: Category[];
  initialProducts: Product[];
  initialCategorySlug?: string;
}

export function MenuExplorer({
  initialCategories,
  initialProducts,
  initialCategorySlug,
}: MenuExplorerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const querySearch = searchParams.get('search') || '';
  const [search, setSearch] = useState(querySearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategorySlug || 'all'
  );
  const [vegFilter, setVegFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>(
    'popular'
  );

  // Sync search param if changes in URL
  useEffect(() => {
    if (querySearch) {
      setSearch(querySearch);
    }
  }, [querySearch]);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    // Category filter
    if (selectedCategory !== 'all') {
      const cat = initialCategories.find((c) => c.slug === selectedCategory);
      if (cat) {
        list = list.filter((p) => p.categoryId === cat.id);
      }
    }

    // Veg / Non-veg filter
    if (vegFilter === 'veg') {
      list = list.filter((p) => p.isVeg);
    } else if (vegFilter === 'nonveg') {
      list = list.filter((p) => !p.isVeg);
    }

    // Bestseller filter
    if (onlyBestsellers) {
      list = list.filter((p) => p.isBestseller);
    }

    // Search filter (name, description, ingredients, category)
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      // Default: bestsellers first
      list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    return list;
  }, [
    initialProducts,
    initialCategories,
    selectedCategory,
    vegFilter,
    onlyBestsellers,
    search,
    sortBy,
  ]);

  const activeCategoryObj = initialCategories.find((c) => c.slug === selectedCategory);

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setVegFilter('all');
    setOnlyBestsellers(false);
    setSortBy('popular');
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedCategory !== 'all' ||
    vegFilter !== 'all' ||
    onlyBestsellers ||
    sortBy !== 'popular';

  return (
    <div className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Menu Page Banner & Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Master Chef Curated Selection</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-dark tracking-tight">
            {activeCategoryObj ? activeCategoryObj.name : 'Explore Our Menu'}
          </h1>

          <p className="text-sm sm:text-base text-brand-gray-600 font-normal leading-relaxed">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Something truly delicious for every craving, slow cooked to perfection.'}
          </p>
        </div>

        {/* Search & Main Filter Toolbar */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-card mb-8 space-y-4">
          {/* Top Row: Search Input + Veg Toggle + Sort */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search for biryani, paneer, noodles, momos, sweets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm text-brand-dark placeholder-brand-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-colors font-medium"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-brand-dark p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Filters Pill Group */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              {/* Veg Toggle */}
              <button
                onClick={() =>
                  setVegFilter((prev) => (prev === 'veg' ? 'all' : 'veg'))
                }
                className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold border transition-all flex items-center space-x-1.5 shrink-0 ${
                  vegFilter === 'veg'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white" />
                <span>Veg Only</span>
              </button>

              {/* Non-Veg Toggle */}
              <button
                onClick={() =>
                  setVegFilter((prev) => (prev === 'nonveg' ? 'all' : 'nonveg'))
                }
                className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold border transition-all flex items-center space-x-1.5 shrink-0 ${
                  vegFilter === 'nonveg'
                    ? 'bg-rose-600 border-rose-600 text-white shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-white" />
                <span>Non-Veg</span>
              </button>

              {/* Bestseller Toggle */}
              <button
                onClick={() => setOnlyBestsellers(!onlyBestsellers)}
                className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold border transition-all flex items-center space-x-1.5 shrink-0 ${
                  onlyBestsellers
                    ? 'bg-brand-orange border-brand-orange text-white shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Bestsellers</span>
              </button>

              {/* Sort Dropdown */}
              <div className="relative shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-stone-50 border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-orange cursor-pointer pr-8"
                >
                  <option value="popular">Sort: Popular</option>
                  <option value="rating">Sort: High Rating</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bottom Row: Category Horizontal Scroll Tabs */}
          <div className="pt-3 border-t border-stone-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-brand-dark text-white shadow'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-brand-dark'
              }`}
            >
              All Items ({initialProducts.length})
            </button>

            {initialCategories.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all shrink-0 ${
                    isSelected
                      ? 'bg-brand-orange text-white shadow'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-brand-dark'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter & Active Filter Reset Bar */}
        <div className="flex items-center justify-between mb-6 text-xs text-brand-gray-500 font-medium">
          <p>
            Showing <strong className="text-brand-dark">{filteredProducts.length}</strong> delicious dishes
            {selectedCategory !== 'all' && ` in ${activeCategoryObj?.name}`}
          </p>

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-brand-orange hover:underline font-bold flex items-center space-x-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        {/* Products Grid / Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty Search / Filter State per PRD Section 19 & 53 */
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-card max-w-lg mx-auto my-10 space-y-4">
            <div className="w-24 h-24 rounded-full bg-orange-100 text-brand-orange flex items-center justify-center text-4xl mx-auto shadow-inner">
              🍲
            </div>
            <div>
              <h3 className="font-heading font-black text-2xl text-brand-dark">
                Nothing Tasty Found
              </h3>
              <p className="text-xs sm:text-sm text-brand-gray-500 mt-1 max-w-xs mx-auto">
                We couldn't find any dishes matching "{search}". Try searching for biryani, paneer, noodles, or clear filters.
              </p>
            </div>
            <button
              onClick={clearAllFilters}
              className="bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs px-6 py-3 rounded-full shadow transition-transform active:scale-95"
            >
              RESET ALL FILTERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
