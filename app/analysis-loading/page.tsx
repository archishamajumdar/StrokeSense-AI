'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Zap } from 'lucide-react';

export default function AnalysisLoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return prev;
        }
        return prev + Math.random() * 30;
      });
    }, 500);

    // After 3 seconds, redirect to results
    const timeout = setTimeout(() => {
      clearInterval(interval);
      router.push('/results');
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-4">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-blue-900">StrokeSense AI</h1>
        </div>
      </div>

      {/* Loading Animation */}
      <div className="w-full max-w-md">
        {/* Main Loading Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
            <div
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-600 animate-spin"
              style={{ animationDuration: '1.5s' }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-8 h-8 text-blue-600 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Status Text */}
        <h2 className="text-2xl font-bold text-blue-900 text-center mb-2">
          Analyzing symptoms using AI...
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Our advanced AI is processing your symptoms to provide accurate risk assessment.
        </p>

        {/* Progress Bar */}
        <div className="bg-gray-200 rounded-full h-2 overflow-hidden mb-6">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>

        {/* Progress Text */}
        <p className="text-center text-sm text-gray-600">
          {Math.min(Math.round(progress), 100)}% Complete
        </p>
      </div>

      {/* Info Text */}
      <div className="mt-16 text-center max-w-md">
        <p className="text-xs text-gray-500">
          This analysis takes a few seconds. Please do not close this page.
        </p>
      </div>
    </div>
  );
}
