import { useState } from 'react';

interface Module2Props {
  extractedConditions: string[];
  onConfirm: (condition: string) => void;
  onBack: () => void;
}

const Module2_ConditionConfirmation = ({ extractedConditions, onConfirm, onBack }: Module2Props) => {
  const [selectedCondition, setSelectedCondition] = useState<string>('');

  const handleConfirm = () => {
    if (selectedCondition) {
      onConfirm(selectedCondition);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 2: Condition Confirmation
          </h2>
          <p className="text-gray-600">
            ClinicalBERT has extracted the following chronic condition(s) from the clinical note. Please confirm the primary condition for this case.
          </p>
        </div>

        <div className="mb-8">
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">
                  <strong>Analysis Complete:</strong> {extractedConditions.length} condition(s) detected
                </p>
              </div>
            </div>
          </div>

          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Detected Chronic Conditions
          </label>

          <div className="space-y-3">
            {extractedConditions.map((condition, index) => (
              <div
                key={index}
                onClick={() => setSelectedCondition(condition)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedCondition === condition
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-300 hover:border-gray-400 bg-white'
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedCondition === condition
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-400'
                    }`}
                  >
                    {selectedCondition === condition && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{condition}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedCondition && (
          <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500">
            <p className="text-sm text-blue-700">
              <strong>Selected:</strong> {selectedCondition}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Authi 1.0 will now retrieve ICD-10 codes associated with this condition.
            </p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center"
          >
            <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Clinical Note
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedCondition}
            className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
          >
            Confirm Condition
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Module2_ConditionConfirmation;

