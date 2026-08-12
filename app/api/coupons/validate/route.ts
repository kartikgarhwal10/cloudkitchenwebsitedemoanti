import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { code, subtotal } = await request.json();
    if (!code) {
      return NextResponse.json({ success: false, error: 'Coupon code required' }, { status: 400 });
    }

    const coupon = db.getCouponByCode(code);
    if (!coupon) {
      return NextResponse.json({ success: false, error: 'Invalid or expired coupon code' }, { status: 404 });
    }

    if (subtotal && subtotal < coupon.minOrder) {
      return NextResponse.json({
        success: false,
        error: `Minimum order amount of ₹${coupon.minOrder} required for coupon ${coupon.code}`,
      }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: coupon });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Validation failed' }, { status: 500 });
  }
}
