import React from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { ProductDetailView } from '@/components/product/ProductDetailView';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = db.getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found | Urban Tadka Kitchen' };

  return {
    title: `${product.name} | Order Online | Urban Tadka Kitchen`,
    description: product.description,
  };
}

export const revalidate = 0;

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = db.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Get related products in same category or bestsellers
  const relatedProducts = db
    .getProducts({ categoryId: product.categoryId })
    .filter((p) => p.id !== product.id);

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
