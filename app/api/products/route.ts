import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get('categoryId') || undefined;
  const categorySlug = searchParams.get('categorySlug') || undefined;
  const isVeg = searchParams.get('isVeg') ? searchParams.get('isVeg') === 'true' : undefined;
  const isBestseller = searchParams.get('isBestseller') === 'true' || undefined;
  const search = searchParams.get('search') || undefined;
  const sortBy = (searchParams.get('sortBy') as any) || undefined;

  const products = db.getProducts({
    categoryId,
    categorySlug,
    isVeg,
    isBestseller,
    search,
    sortBy,
  });

  return NextResponse.json({ success: true, count: products.length, data: products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct = db.addProduct(body);
    return NextResponse.json({ success: true, data: newProduct }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Invalid product data' }, { status: 400 });
  }
}
