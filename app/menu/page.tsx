import React, { Suspense } from 'react';
import { db } from '@/lib/db';
import { MenuExplorer } from '@/components/menu/MenuExplorer';

export const metadata = {
  title: 'Explore Menu | Urban Tadka Kitchen',
  description:
    'Browse our full cloud kitchen menu: Dum Biryani, Paneer Curries, Dal Makhani, Combos, Desserts, and Beverages in Jaipur.',
};

export const revalidate = 0;

export default function MenuPage() {
  const categories = db.getCategories();
  const products = db.getProducts();

  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading Menu...</div>}>
      <MenuExplorer initialCategories={categories} initialProducts={products} />
    </Suspense>
  );
}
