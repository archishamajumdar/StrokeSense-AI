import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    const secret = process.env.RAZORPAY_KEY_SECRET || 'YourTestKeySecretHere';

    if (!secret || secret === 'YourTestKeySecretHere') {
      console.warn('Warning: Using dummy Razorpay Secret for verification.');
    }

    // Verify the signature using HMAC-SHA256
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json(
        { status: 'failure', message: 'Payment verification failed' },
        { status: 400 }
      );
    }

    // Payment is authentic and verified
    return NextResponse.json(
      { status: 'success', message: 'Payment verified successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error verifying Razorpay signature:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
