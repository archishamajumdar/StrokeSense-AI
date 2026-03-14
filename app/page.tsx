'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 py-4 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <Heart className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-blue-900">StrokeSense AI</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 text-balance">
            AI Early Stroke Detection Assistant
          </h2>
          
          <p className="text-lg text-gray-600 mb-8 text-pretty leading-relaxed">
            StrokeSense AI checks for early signs of stroke using advanced symptom analysis. 
            Quick, reliable, and designed to help you get medical attention when it matters most.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-blue-900">How it works:</span> Answer a few simple questions about your symptoms, 
              and our AI will analyze your risk level. If we detect high risk, we'll recommend immediate emergency care.
            </p>
          </div>

          <Link href="/stroke-test">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
              Start Stroke Check
            </Button>
          </Link>

          <p className="text-xs text-gray-500 mt-6">
            This tool is not a replacement for professional medical diagnosis. Always seek immediate emergency care if you suspect a stroke.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-blue-100 py-4 px-4 text-center text-sm text-gray-600">
        <p>StrokeSense AI - Empowering early detection for better outcomes</p>
      </footer>
    </div>
  );
}
