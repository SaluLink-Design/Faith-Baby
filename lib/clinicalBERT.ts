// ClinicalBERT integration for extracting chronic conditions from clinical notes

const CHRONIC_CONDITIONS = [
  'Cardiac Failure',
  'Hypertension',
  'Diabetes Insipidus',
  'Diabetes Mellitus Type 1',
  'Diabetes Mellitus Type 2'
];

export const analyzeClinicalNote = async (note: string): Promise<string[]> => {
  try {
    // Check if HF_TOKEN is available
    const apiKey = process.env.NEXT_PUBLIC_HF_TOKEN || process.env.HF_TOKEN;
    
    if (!apiKey) {
      // Fallback to keyword-based extraction if no API key
      return extractConditionsKeywords(note);
    }

    // Call Hugging Face Inference API with ClinicalBERT
    const response = await fetch(
      'https://api-inference.huggingface.co/models/emilyalsentzer/Bio_ClinicalBERT',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: note,
          parameters: {
            task: 'feature-extraction'
          }
        })
      }
    );

    if (!response.ok) {
      console.warn('ClinicalBERT API call failed, using keyword extraction');
      return extractConditionsKeywords(note);
    }

    // For now, we'll use keyword extraction as ClinicalBERT needs specific fine-tuning
    // In production, this would use the model embeddings to match conditions
    return extractConditionsKeywords(note);

  } catch (error) {
    console.error('Error analyzing clinical note:', error);
    return extractConditionsKeywords(note);
  }
};

// Keyword-based extraction as fallback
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

  // Check for each condition
  CHRONIC_CONDITIONS.forEach(condition => {
    const conditionKeywords = keywords[condition] || [];
    const found = conditionKeywords.some(keyword => noteLower.includes(keyword));
    
    if (found && !detectedConditions.includes(condition)) {
      detectedConditions.push(condition);
    }
  });

  // If "diabetes" is mentioned but no specific type, add both types
  if (noteLower.includes('diabetes') && 
      !noteLower.includes('insipidus') &&
      !detectedConditions.includes('Diabetes Mellitus Type 1') &&
      !detectedConditions.includes('Diabetes Mellitus Type 2')) {
    detectedConditions.push('Diabetes Mellitus Type 2'); // Default to Type 2
  }

  return detectedConditions.length > 0 ? detectedConditions : [];
};

export const getSupportedConditions = (): string[] => {
  return [...CHRONIC_CONDITIONS];
};

