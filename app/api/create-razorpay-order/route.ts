import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency = 'INR', receipt = 'receipt_' + Date.now() } = body;

    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required' },
        { status: 400 }
      );
    }

    // Initialize Razorpay with keys from environment variables
    const key_id = process.env.RAZORPAY_KEY_ID || 'rzp_test_YourTestKeyIdHere';
    const key_secret = process.env.RAZORPAY_KEY_SECRET || 'YourTestKeySecretHere';

    if (!key_id || key_id === 'rzp_test_YourTestKeyIdHere') {
      console.warn('Warning: Using dummy Razorpay Key ID. Please set RAZORPAY_KEY_ID in environment variables for real payments.');
    }

    const razorpay = new Razorpay({
      key_id: key_id,
      key_secret: key_secret,
    });

    const options = {
      amount: Math.round(amount * 100), // Razorpay expects amount in the smallest currency unit (paise for INR)
      currency,
      receipt,
      payment_capture: 1 // Auto capture
    };

    const order = await razorpay.orders.create(options);
    
    if (!order) {
      return NextResponse.json(
        { error: 'Failed to create order with Razorpay' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
