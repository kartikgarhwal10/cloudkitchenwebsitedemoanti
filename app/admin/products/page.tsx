'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  UtensilsCrossed,
  Plus,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  Flame,
  Star,
  Sparkles,
} from 'lucide-react';
import { initialProducts, initialCategories } from '@/lib/data/seed-data';
import { Product } from '@/lib/types';
import { VegBadge } from '@/components/common/VegBadge';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/context/toast-context';

export default function AdminProductsPage() {
  const { success, info } = useToast();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state for Add/Edit
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 249,
    discountPrice: 219,
    categoryId: 'cat-biryani',
    categoryName: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    isVeg: true,
    isAvailable: true,
    isBestseller: false,
    isNew: false,
    prepTime: '20 mins',
    servingInfo: 'Serves 1-2',
    rating: 4.8,
    reviewCount: 40,
    ingredients: ['Spices', 'Desi Ghee', 'Fresh Ingredients'],
  });

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.categoryId === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: 249,
      discountPrice: 219,
      categoryId: 'cat-biryani',
      categoryName: 'Biryani',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
      isVeg: true,
      isAvailable: true,
      isBestseller: false,
      isNew: true,
      prepTime: '20 mins',
      servingInfo: 'Serves 1-2',
      rating: 4.8,
      reviewCount: 1,
      ingredients: ['Fresh Spices', 'Pure Desi Ghee'],
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsAddModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this dish from the menu?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      success('Dish deleted from catalog');
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = initialCategories.find((c) => c.id === formData.categoryId);

    if (editingProduct) {
      // Update
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? ({
                ...p,
                ...formData,
                categoryName: cat?.name || p.categoryName,
                slug: formData.name ? formData.name.toLowerCase().replace(/ /g, '-') : p.slug,
              } as Product)
            : p
        )
      );
      success(`Updated "${formData.name}" successfully!`);
    } else {
      // Create
      const newProd: Product = {
        ...formData,
        id: `prod-${Date.now()}`,
        slug: formData.name!.toLowerCase().replace(/ /g, '-'),
        categoryName: cat?.name || 'Main Course',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Product;

      setProducts((prev) => [newProd, ...prev]);
      success(`Added new dish "${newProd.name}" to menu!`);
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
            Dish & Menu Management
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Total {products.length} active recipes and culinary packages.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-5 py-3 rounded-2xl shadow flex items-center space-x-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW DISH</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search dishes by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs sm:text-sm bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-stone-50 border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          >
            <option value="all">All Categories</option>
            {initialCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product List Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Dish</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Type</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Badges</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900 text-xs sm:text-sm">{product.name}</p>
                        <p className="text-[10px] text-stone-400 truncate max-w-xs">{product.description}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 font-semibold text-stone-700">{product.categoryName}</td>

                  <td className="p-4">
                    <span className="font-extrabold text-stone-900">
                      {formatPrice(product.discountPrice || product.price)}
                    </span>
                    {product.discountPrice && (
                      <span className="text-[10px] text-stone-400 line-through block">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <VegBadge isVeg={product.isVeg} size="sm" showLabel />
                  </td>

                  <td className="p-4 font-bold text-amber-600">
                    ★ {product.rating} ({product.reviewCount})
                  </td>

                  <td className="p-4 space-x-1">
                    {product.isBestseller && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                        Bestseller
                      </span>
                    )}
                    {product.isNew && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                        New
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 inline-block transition-colors"
                      title="Edit dish"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 inline-block transition-colors"
                      title="Delete dish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-floating max-w-xl w-full p-6 sm:p-8 border border-stone-200 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-heading font-black text-xl text-stone-900">
                {editingProduct ? 'Edit Dish Details' : 'Add New Culinary Dish'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-stone-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Dish Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Shahi Paneer"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Description *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Appetizing description of flavors, textures and preparation..."
                  className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Standard Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price || 0}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Discount Price (₹)</label>
                  <input
                    type="number"
                    value={formData.discountPrice || 0}
                    onChange={(e) => setFormData({ ...formData, discountPrice: Number(e.target.value) })}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  >
                    {initialCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Preparation Time</label>
                  <input
                    type="text"
                    value={formData.prepTime || '20 mins'}
                    onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-600 mb-1">Food Image URL</label>
                <input
                  type="url"
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2 border-t border-stone-100">
                <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isVeg}
                    onChange={(e) => setFormData({ ...formData, isVeg: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                  />
                  <span>Pure Vegetarian</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isBestseller}
                    onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
                    className="rounded text-brand-orange focus:ring-brand-orange w-4 h-4"
                  />
                  <span>Mark as Bestseller</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                  />
                  <span>New Launch</span>
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-700 hover:bg-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-orange text-white hover:bg-brand-orangeHover shadow"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
