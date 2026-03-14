import { NextRequest, NextResponse } from 'next/server';

interface Symptoms {
  facialDropping: boolean;
  armWeakness: boolean;
  speechDifficulty: boolean;
  dizziness: boolean;
  severeHeadache: boolean;
  visionProblems: boolean;
}

interface AnalysisResult {
  riskLevel: 'Low' | 'Moderate' | 'High';
  detectedSymptoms: string[];
  recommendations: string[];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const symptoms: Symptoms = body.symptoms;

    if (!symptoms) {
      return NextResponse.json(
        { error: 'Symptoms data required' },
        { status: 400 }
      );
    }

    // Analyze symptoms using AI/ML logic
    const analysis = analyzeSymptoms(symptoms);

    console.log('Analysis result:', {
      riskLevel: analysis.riskLevel,
      detectedCount: analysis.detectedSymptoms.length,
    });

    return NextResponse.json(analysis, { status: 200 });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}

function analyzeSymptoms(symptoms: Symptoms): AnalysisResult {
  const detectedSymptoms: string[] = [];
  let riskScore = 0;

  // Map symptoms to descriptions
  const symptomMap: Record<keyof Symptoms, string> = {
    facialDropping: 'Facial drooping detected',
    armWeakness: 'Arm weakness or numbness',
    speechDifficulty: 'Speech difficulty observed',
    dizziness: 'Sudden dizziness reported',
    severeHeadache: 'Severe headache noted',
    visionProblems: 'Vision problems detected',
  };

  // Count active symptoms
  Object.entries(symptoms).forEach(([key, value]) => {
    if (value && key in symptomMap) {
      detectedSymptoms.push(symptomMap[key as keyof Symptoms]);
      riskScore++;
    }
  });

  // Determine risk level based on symptom count and combination
  const hasFAS =
    symptoms.facialDropping &&
    symptoms.armWeakness &&
    symptoms.speechDifficulty;

  let riskLevel: 'Low' | 'Moderate' | 'High';

  if (riskScore >= 3 || hasFAS) {
    // High risk: 3 or more symptoms, OR the FAS combination (Facial, Arm, Speech)
    riskLevel = 'High';
  } else if (riskScore >= 1) {
    // Moderate risk: 1-2 symptoms
    riskLevel = 'Moderate';
  } else {
    // Low risk: no symptoms
    riskLevel = 'Low';
  }

  // Generate recommendations based on risk level
  const recommendations = generateRecommendations(riskLevel, detectedSymptoms);

  return {
    riskLevel,
    detectedSymptoms,
    recommendations,
  };
}

function generateRecommendations(
  riskLevel: string,
  detectedSymptoms: string[]
): string[] {
  if (riskLevel === 'High') {
    return [
      'Seek emergency medical care immediately',
      'Call your local emergency number or hospital',
      'Inform healthcare providers of all symptoms',
      'Do not delay in getting professional evaluation',
      'Consider stroke protocol at nearest hospital',
    ];
  } else if (riskLevel === 'Moderate') {
    return [
      'Contact your healthcare provider as soon as possible',
      'Describe all symptoms in detail',
      'Schedule urgent medical evaluation if available',
      'Monitor symptoms for any changes or progression',
      'Seek immediate help if symptoms worsen or new symptoms appear',
    ];
  } else {
    return [
      'No immediate risk indicators detected',
      'Maintain a healthy lifestyle with regular exercise',
      'Schedule regular health checkups with your doctor',
      'Manage any chronic conditions (high blood pressure, diabetes, etc.)',
      'Seek immediate care if any stroke symptoms develop',
    ];
  }
}
