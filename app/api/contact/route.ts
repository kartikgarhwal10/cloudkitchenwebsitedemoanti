import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, phone, email, message } = await request.json();

    if (!name || !phone || !message) {
      return NextResponse.json({ success: false, error: 'Name, phone, and message are required' }, { status: 400 });
    }

    // In a production setup, this sends emails or SMS
    return NextResponse.json({
      success: true,
      message: 'Inquiry received. Urban Tadka Kitchen desk will respond shortly.',
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to process message' }, { status: 500 });
  }
}
