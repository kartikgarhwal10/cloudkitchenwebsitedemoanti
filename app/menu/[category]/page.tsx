import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { MenuExplorer } from '@/components/menu/MenuExplorer';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;

  const category = db.getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: 'Category Not Found | Urban Tadka Kitchen',
    };
  }

  return {
    title: `${category.name} Menu | Urban Tadka Kitchen`,
    description: category.description,
  };
}

export const revalidate = 0;

export default async function CategoryMenuPage({
  params,
}: CategoryPageProps) {
  const { category: categorySlug } = await params;

  const category = db.getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const categories = db.getCategories();
  const products = db.getProducts();

  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm">
          Loading Category Menu...
        </div>
      }
    >
      <MenuExplorer
        initialCategories={categories}
        initialProducts={products}
        initialCategorySlug={categorySlug}
      />
    </Suspense>
  );
}