import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const categories = db.getCategories();
  return NextResponse.json({ success: true, count: categories.length, data: categories });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newCategory = db.addCategory(body);
    return NextResponse.json({ success: true, data: newCategory }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Invalid category data' }, { status: 400 });
  }
}
