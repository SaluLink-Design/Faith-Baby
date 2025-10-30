import type { NextApiRequest, NextApiResponse } from 'next';

type AnalyzeResponse = {
  conditions: string[];
  error?: string;
};

const CHRONIC_CONDITIONS = [
  'Cardiac Failure',
  'Hypertension',
  'Diabetes Insipidus',
  'Diabetes Mellitus Type 1',
  'Diabetes Mellitus Type 2'
];

const extractConditionsKeywords = (note: string): string[] => {
  const noteLower = note.toLowerCase();
  const detectedConditions: string[] = [];

  const keywords: { [key: string]: string[] } = {
    'Cardiac Failure': [
      'heart failure', 'cardiac failure', 'congestive heart failure',
      'chf', 'left ventricular failure', 'hf', 'cardiomyopathy'
    ],
    'Hypertension': [
      'hypertension', 'high blood pressure', 'htn', 'elevated bp',
      'hypertensive', 'blood pressure control'
    ],
    'Diabetes Insipidus': [
      'diabetes insipidus', 'polyuria', 'polydipsia', 'di',
      'nephrogenic diabetes insipidus'
    ],
    'Diabetes Mellitus Type 1': [
      'type 1 diabetes', 'diabetes type 1', 't1dm', 'iddm',
      'insulin dependent diabetes', 'type i diabetes', 'juvenile diabetes'
    ],
    'Diabetes Mellitus Type 2': [
      'type 2 diabetes', 'diabetes type 2', 't2dm', 'niddm',
      'non-insulin dependent diabetes', 'type ii diabetes', 'adult onset diabetes'
    ]
  };

  CHRONIC_CONDITIONS.forEach(condition => {
    const conditionKeywords = keywords[condition] || [];
    const found = conditionKeywords.some(keyword => noteLower.includes(keyword));
    
    if (found && !detectedConditions.includes(condition)) {
      detectedConditions.push(condition);
    }
  });

  if (noteLower.includes('diabetes') && 
      !noteLower.includes('insipidus') &&
      !detectedConditions.includes('Diabetes Mellitus Type 1') &&
      !detectedConditions.includes('Diabetes Mellitus Type 2')) {
    detectedConditions.push('Diabetes Mellitus Type 2');
  }

  return detectedConditions;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AnalyzeResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ conditions: [], error: 'Method not allowed' });
  }

  try {
    const { note } = req.body;

    if (!note || typeof note !== 'string') {
      return res.status(400).json({ conditions: [], error: 'Invalid note provided' });
    }

    // Use keyword-based extraction
    const conditions = extractConditionsKeywords(note);

    return res.status(200).json({ conditions });
  } catch (error) {
    console.error('Error analyzing note:', error);
    return res.status(500).json({ conditions: [], error: 'Analysis failed' });
  }
}

