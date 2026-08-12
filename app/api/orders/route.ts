import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const orders = db.getOrders();
  return NextResponse.json({ success: true, count: orders.length, data: orders });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newOrder = db.createOrder(body);
    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 400 });
  }
}
