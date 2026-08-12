import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { ProductDetailView } from '@/components/product/ProductDetailView';

interface ProductPageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ProductPageProps) {
  const product = db.getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found | Urban Tadka Kitchen' };

  return {
    title: `${product.name} | Order Online | Urban Tadka Kitchen`,
    description: product.description,
  };
}

export const revalidate = 0;

export default function ProductPage({ params }: ProductPageProps) {
  const product = db.getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  // Get related products in same category or bestsellers
  const relatedProducts = db
    .getProducts({ categoryId: product.categoryId })
    .filter((p) => p.id !== product.id);

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
