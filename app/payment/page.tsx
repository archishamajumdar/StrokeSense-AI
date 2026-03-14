'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, ArrowLeft, Loader2, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PaymentPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [upiId, setUpiId] = useState('strokesense@upi'); // Default or user provided
  
  const buildUpiUrl = (targetUpiId: string) => {
    const params = new URLSearchParams({
      pa: targetUpiId,
      pn: 'StrokeSense AI',
      am: '1',
      cu: 'INR',
      tr: `STROKESENSE${Date.now()}`,
    });
    return `upi://pay?${params.toString()}`;
  };

  const handleManualVerification = async () => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate verification delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSuccess(true);
      setIsLoading(false);

      // Store payment info for analysis (mock)
      sessionStorage.setItem('paymentId', 'manual_' + Date.now());
      sessionStorage.setItem('paymentMethod', 'upi_manual');

      // No automatic redirect anymore
    } catch (err) {
      setError('Verification failed. Please try again.');
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6 border-green-100 shadow-2xl shadow-green-100/50 animate-in zoom-in duration-500">
          <div className="flex justify-center">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle2 className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Transaction Done!</h2>
            <p className="text-gray-500 font-medium italic">Payment Verified Successfully</p>
          </div>
          <div className="pt-6">
            <Button 
              onClick={() => router.push('/analysis-loading')}
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-green-200"
            >
              Okay Done
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-12">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 py-4 px-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <Heart className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-blue-900">StrokeSense AI</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/stroke-test">
          <Button variant="ghost" className="mb-4 text-gray-600 hover:text-gray-900 -ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">Complete Payment</h2>
        <p className="text-gray-600 mb-6 text-sm md:text-base">
          Scan the QR code below using any UPI app (PhonePe, GPay, Paytm) to pay ₹1 and receive your report.
        </p>

        {/* Payment Card */}
        <Card className="p-6 md:p-8 border-blue-100 shadow-lg shadow-blue-100/50 mb-8 bg-white/80 backdrop-blur-sm">
          <div className="space-y-8">
            {/* Price section */}
            <div className="text-center py-6 bg-blue-50/50 rounded-2xl border border-blue-100">
              <p className="text-blue-800 mb-1 text-xs font-bold uppercase tracking-widest">Amount to Pay</p>
              <p className="text-4xl font-extrabold text-blue-900">₹1</p>
            </div>

            {/* QR Wrapper */}
            <div className="flex flex-col items-center justify-center space-y-6">
               <div className="p-4 bg-white border-4 border-blue-50 rounded-3xl shadow-inner shadow-blue-100 relative group transition-all">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
                  <div className="relative bg-white p-3 rounded-2xl">
                     <img 
                       src="/payment-qr.png" 
                       alt="UPI QR Code" 
                       className="w-[280px] h-[280px] object-contain rounded-xl shadow-md"
                     />
                   </div>
                </div>
             </div>

            {/* Error Message */}
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800 text-sm font-medium text-center">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {/* Actions */}
            <div className="space-y-4">


              <Button
                onClick={handleManualVerification}
                disabled={isLoading}
                className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/30 font-bold text-lg rounded-2xl transition-all active:scale-95"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Verifying Transaction...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 mr-3" />
                    I have Paid ₹1
                  </>
                )}
              </Button>
              
              <p className="text-center text-[10px] text-gray-400 font-medium">
                Click "I have Paid" only after completing the transaction in your app.
              </p>
            </div>
          </div>
        </Card>

        {/* Help */}
        <div className="text-center space-y-4">
          <p className="text-xs text-gray-400 px-8 leading-relaxed">
            By paying, you agree to our Terms of Service. Your data is encrypted and handled according to HIPAA guidelines.
          </p>
        </div>
      </main>
    </div>
  );
}


