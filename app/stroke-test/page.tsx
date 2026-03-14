'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function StrokeTestPage() {
  const router = useRouter();
  const [symptoms, setSymptoms] = useState({
    facialDropping: false,
    armWeakness: false,
    speechDifficulty: false,
    dizziness: false,
    severeHeadache: false,
    visionProblems: false,
  });



  // Load persistence state
  useEffect(() => {
    const savedSymptoms = sessionStorage.getItem('symptoms');
    if (savedSymptoms) {
      try {
        setSymptoms(JSON.parse(savedSymptoms));
      } catch (e) {
        console.error('Failed to parse symptoms from sessionStorage', e);
      }
    }
    
    return () => {};
  }, []);

  const handleSymptomChange = (symptom: keyof typeof symptoms) => {
    setSymptoms(prev => ({
      ...prev,
      [symptom]: !prev[symptom],
    }));
  };



  const handleContinue = () => {
    // Store symptoms in sessionStorage for the payment page
    sessionStorage.setItem('symptoms', JSON.stringify(symptoms));
    router.push('/payment');
  };

  const symptomCount = Object.values(symptoms).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 py-4 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <Heart className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-blue-900">StrokeSense AI</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>

        {/* Title */}
        <h2 className="text-3xl font-bold text-blue-900 mb-2">Stroke Risk Assessment</h2>
        <p className="text-gray-600 mb-8">
          Please answer the following questions about your current symptoms. Your honest answers help us provide accurate risk assessment.
        </p>

        {/* Alert */}
        <Alert className="mb-8 border-orange-200 bg-orange-50">
          <AlertDescription className="text-orange-800">
            If you experience severe symptoms or lose consciousness, call emergency services immediately. Do not wait.
          </AlertDescription>
        </Alert>

        <div className="max-w-2xl mx-auto">
          {/* Symptoms Form */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
              Symptom Checklist
            </h3>

            <Card className="p-8 border-blue-100 shadow-sm">
              <div className="space-y-6">
                {/* Facial Dropping */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="facial"
                    checked={symptoms.facialDropping}
                    onCheckedChange={() => handleSymptomChange('facialDropping')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="facial" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Facial Dropping</span>
                    <p className="text-gray-600 mt-1 italic">One side of face droops or feels numb</p>
                  </Label>
                </div>

                {/* Arm Weakness */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="arm"
                    checked={symptoms.armWeakness}
                    onCheckedChange={() => handleSymptomChange('armWeakness')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="arm" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Arm Weakness</span>
                    <p className="text-gray-600 mt-1 italic">Sudden weakness or numbness in arm</p>
                  </Label>
                </div>

                {/* Speech Difficulty */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="speech"
                    checked={symptoms.speechDifficulty}
                    onCheckedChange={() => handleSymptomChange('speechDifficulty')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="speech" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Speech Difficulty</span>
                    <p className="text-gray-600 mt-1 italic">Slurred speech or difficulty speaking</p>
                  </Label>
                </div>

                {/* Dizziness */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="dizziness"
                    checked={symptoms.dizziness}
                    onCheckedChange={() => handleSymptomChange('dizziness')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="dizziness" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Sudden Dizziness</span>
                    <p className="text-gray-600 mt-1 italic">Loss of balance or coordination</p>
                  </Label>
                </div>

                {/* Severe Headache */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="headache"
                    checked={symptoms.severeHeadache}
                    onCheckedChange={() => handleSymptomChange('severeHeadache')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="headache" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Severe Headache</span>
                    <p className="text-gray-600 mt-1 italic">Sudden severe headache without cause</p>
                  </Label>
                </div>

                {/* Vision Problems */}
                <div className="flex items-start space-x-4 p-2 hover:bg-blue-50/50 rounded-xl transition-colors">
                  <Checkbox
                    id="vision"
                    checked={symptoms.visionProblems}
                    onCheckedChange={() => handleSymptomChange('visionProblems')}
                    className="mt-1 w-5 h-5"
                  />
                  <Label htmlFor="vision" className="text-gray-700 cursor-pointer flex-1">
                    <span className="font-bold text-blue-900 text-lg">Vision Problems</span>
                    <p className="text-gray-600 mt-1 italic">Sudden vision loss or blurred vision</p>
                  </Label>
                </div>
              </div>
            </Card>

            {/* Symptom Count Container */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between">
              <div>
                <p className="text-blue-100 font-medium">Assessment Status</p>
                <p className="text-lg font-bold">Checking your symptoms...</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-white">{symptomCount}/6</p>
                <p className="text-xs text-blue-100 font-medium">Symptoms Found</p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="mt-12 flex gap-4">
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full border-gray-300 text-gray-700">
              Cancel
            </Button>
          </Link>
          <Button
            onClick={handleContinue}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Continue to Payment
          </Button>
        </div>
      </main>
    </div>
  );
}
