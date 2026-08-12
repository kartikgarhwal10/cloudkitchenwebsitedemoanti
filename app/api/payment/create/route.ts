import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { amount, currency = 'INR', receipt } = await request.json();

    // Simulated Gateway Order ID (e.g. order_NZx123456)
    const gatewayOrderId = `order_${Math.random().toString(36).substring(2, 12)}`;

    return NextResponse.json({
      success: true,
      data: {
        id: gatewayOrderId,
        amount: amount * 100, // amount in paise
        currency,
        receipt: receipt || `rcpt_${Date.now()}`,
        status: 'created',
        keyId: 'rzp_test_demo_urbantadka',
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Payment initialization failed' }, { status: 500 });
  }
}
