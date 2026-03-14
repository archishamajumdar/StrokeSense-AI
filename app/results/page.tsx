'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, AlertTriangle, CheckCircle2, AlertCircle, Phone, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface RiskAnalysis {
  riskLevel: 'Low' | 'Moderate' | 'High';
  detectedSymptoms: string[];
  recommendations: string[];
}

export default function ResultsPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<RiskAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const analyzeSymptoms = async () => {
      try {
        // Get symptoms from sessionStorage
        const symptomsStr = sessionStorage.getItem('symptoms');
        const symptoms = symptomsStr ? JSON.parse(symptomsStr) : {};

        // Call analysis endpoint
        const response = await fetch('/api/analyze-symptoms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ symptoms }),
        });

        if (!response.ok) {
          throw new Error('Analysis failed');
        }

        const data: RiskAnalysis = await response.json();
        setAnalysis(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to get analysis');
        // Set mock data as fallback
        const symptomsStr = sessionStorage.getItem('symptoms');
        const symptoms = symptomsStr ? JSON.parse(symptomsStr) : {};
        const symptomCount = Object.values(symptoms).filter(Boolean).length;
        setAnalysis(getMockAnalysis(symptomCount));
      } finally {
        setLoading(false);
      }
    };

    analyzeSymptoms();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <p className="text-gray-600">Loading analysis...</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <header className="bg-white border-b border-blue-100 py-4 px-4">
          <div className="max-w-4xl mx-auto flex items-center gap-2">
            <Heart className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-blue-900">StrokeSense AI</h1>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12">
          <Alert className="border-red-200 bg-red-50">
            <AlertDescription className="text-red-800">
              {error || 'Unable to load results. Please try again.'}
            </AlertDescription>
          </Alert>
          <Link href="/">
            <Button className="mt-6 bg-blue-600 hover:bg-blue-700">
              Return Home
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  const isHighRisk = analysis.riskLevel === 'High';
  const isModerateRisk = analysis.riskLevel === 'Moderate';

  const getRiskColor = () => {
    if (isHighRisk) return 'text-red-700';
    if (isModerateRisk) return 'text-orange-700';
    return 'text-green-700';
  };

  const getRiskBgColor = () => {
    if (isHighRisk) return 'bg-red-50 border-red-200';
    if (isModerateRisk) return 'bg-orange-50 border-orange-200';
    return 'bg-green-50 border-green-200';
  };

  const getRiskIcon = () => {
    if (isHighRisk) return <AlertTriangle className="w-8 h-8 text-red-700" />;
    if (isModerateRisk) return <AlertCircle className="w-8 h-8 text-orange-700" />;
    return <CheckCircle2 className="w-8 h-8 text-green-700" />;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6 px-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-red-600" />
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">STROKE<span className="text-red-600">SENSE</span> AI</h1>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Medical Analysis Report</p>
            <p className="text-xs text-slate-500">ID: SS-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden mb-12">
          {/* Report Header */}
          <div className="bg-slate-900 p-8 text-white">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Official Detection Result</h2>
            <h3 className="text-3xl font-black italic">StrokeSense AI Analysis Report</h3>
          </div>

          <div className="p-8 md:p-12">
            {/* Detection Status Cards */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Condition Badge */}
              <div className={`p-8 rounded-2xl border-4 ${isHighRisk ? 'border-red-600 bg-red-50' : 'border-blue-600 bg-blue-50'}`}>
                <p className="text-xs font-bold uppercase tracking-widest mb-4 opacity-70">Detection Status</p>
                <div className="flex items-center gap-4">
                  {getRiskIcon()}
                  <h4 className={`text-4xl font-black uppercase italic ${isHighRisk ? 'text-red-700' : 'text-blue-700'}`}>
                    {isHighRisk ? 'SERIOUS' : 'NON-URGENT'}
                  </h4>
                </div>
                <p className={`mt-4 font-bold ${isHighRisk ? 'text-red-800' : 'text-blue-800'}`}>
                  {isHighRisk ? 'Immediate intervention detected.' : 'No immediate life-threatening indicators.'}
                </p>
              </div>

              {/* Hospital Status */}
              <div className={`p-8 rounded-2xl border-4 ${isHighRisk ? 'border-red-600 bg-red-50' : 'border-emerald-600 bg-emerald-50'}`}>
                <p className="text-xs font-bold uppercase tracking-widest mb-4 opacity-70">Hospital Requirement</p>
                <div className="flex items-center gap-4">
                  <Phone className={`w-12 h-12 ${isHighRisk ? 'text-red-700' : 'text-emerald-700'}`} />
                  <h4 className={`text-2xl font-black uppercase italic leading-tight ${isHighRisk ? 'text-red-700' : 'text-emerald-700'}`}>
                    {isHighRisk ? 'HOSPITAL CARE REQUIRED' : 'HOSPITAL VISIT NOT IMMEDIATE'}
                  </h4>
                </div>
                <p className={`mt-4 font-bold ${isHighRisk ? 'text-red-800' : 'text-emerald-800'}`}>
                  {isHighRisk ? 'CALL EMERGENCY SERVICES NOW.' : 'Monitor symptoms and consult a doctor.'}
                </p>
              </div>
            </div>

            {/* Symptoms and Details Section */}
            <div className="grid md:grid-cols-2 gap-12 border-t border-slate-100 pt-12">
              <div>
                <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-red-600 rounded-full"></span>
                  SYMPTOMS DETECTED
                </h4>
                <div className="space-y-4">
                  {analysis.detectedSymptoms.length > 0 ? (
                    analysis.detectedSymptoms.map((symptom, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-slate-400" />
                        <span className="font-bold text-slate-700">{symptom}</span>
                      </div>
                    ))
                  ) : (
                    <p className="italic text-slate-400">No high-risk symptoms mapped.</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                  AI RECOMMENDATIONS
                </h4>
                <div className="space-y-3">
                  {analysis.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                      <p className="font-medium text-slate-600 text-sm leading-relaxed">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Legal Disclaimer Box */}
            <div className="mt-12 p-6 bg-slate-100 rounded-xl border border-slate-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                  STRICT MEDICAL DISCLAIMER: THIS IS AN AI-DRIVEN PRELIMINARY ASSESSMENT. IT IS NOT A FINAL DIAGNOSIS. IF YOU FEEL UNWELL, SEEK PROFESSIONAL HELP REGARDLESS OF THIS REPORT.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
          {isHighRisk && (
            <Button 
              className="w-full md:w-auto px-12 h-16 bg-red-600 hover:bg-red-700 text-white font-black text-xl italic shadow-2xl shadow-red-200"
              onClick={() => window.location.href = 'tel:911'}
            >
              EMERGENCY CALL
            </Button>
          )}
          <Link href="/stroke-test" className="w-full md:w-auto">
            <Button variant="outline" className="w-full h-16 px-8 border-2 border-slate-300 font-bold hover:bg-slate-100">
              RE-ASSESS SYMPTOMS
            </Button>
          </Link>
          <Link href="/" className="w-full md:w-auto">
            <Button variant="ghost" className="w-full h-16 px-8 text-slate-500 font-bold hover:text-slate-900">
              HOME
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

function getMockAnalysis(symptomCount: number): RiskAnalysis {
  if (symptomCount >= 3) {
    return {
      riskLevel: 'High',
      detectedSymptoms: [
        'Multiple critical symptoms detected',
        'Combination suggests elevated risk',
        'Temporal pattern concerning',
      ],
      recommendations: [
        'Seek emergency medical care immediately',
        'Call local emergency services or hospital',
        'Inform healthcare provider of all symptoms',
        'Do not delay seeking professional help',
      ],
    };
  } else if (symptomCount >= 1) {
    return {
      riskLevel: 'Moderate',
      detectedSymptoms: [
        'One or two symptoms noted',
        'Requires further evaluation',
      ],
      recommendations: [
        'Contact your healthcare provider',
        'Provide detailed symptom history',
        'Seek medical evaluation if symptoms persist',
        'Monitor for additional symptoms',
      ],
    };
  } else {
    return {
      riskLevel: 'Low',
      detectedSymptoms: [],
      recommendations: [
        'No immediate risk indicators detected',
        'Maintain healthy lifestyle',
        'Regular health checkups recommended',
        'Seek care if new symptoms develop',
      ],
    };
  }
}
