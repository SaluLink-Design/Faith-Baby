import { useState } from 'react';
import { Condition } from '../lib/types';

interface Module3Props {
  condition: string;
  icdCodes: Condition[];
  onConfirm: (selectedCodes: Condition[]) => void;
  onBack: () => void;
}

const Module3_ICDCodeSelection = ({ condition, icdCodes, onConfirm, onBack }: Module3Props) => {
  const [selectedCodes, setSelectedCodes] = useState<Condition[]>([]);

  const toggleCode = (code: Condition) => {
    const isSelected = selectedCodes.some(c => c.icdCode === code.icdCode);
    if (isSelected) {
      setSelectedCodes(selectedCodes.filter(c => c.icdCode !== code.icdCode));
    } else {
      setSelectedCodes([...selectedCodes, code]);
    }
  };

  const handleConfirm = () => {
    if (selectedCodes.length > 0) {
      onConfirm(selectedCodes);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 3: ICD-10 Code Selection
          </h2>
          <p className="text-gray-600">
            Select the appropriate ICD-10 code(s) that apply to this patient's condition.
          </p>
        </div>

        <div className="mb-6 p-4 bg-primary-50 border-l-4 border-primary-500">
          <p className="text-sm text-primary-800 font-semibold">
            Condition: {condition}
          </p>
          <p className="text-xs text-primary-700 mt-1">
            Authi 1.0 has retrieved {icdCodes.length} associated ICD-10 code(s)
          </p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Available ICD-10 Codes
          </label>

          <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
            {icdCodes.map((code, index) => {
              const isSelected = selectedCodes.some(c => c.icdCode === code.icdCode);
              return (
                <div
                  key={index}
                  onClick={() => toggleCode(code)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-300 hover:border-gray-400 bg-white'
                  }`}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div
                        className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                          isSelected
                            ? 'border-primary-500 bg-primary-500'
                            : 'border-gray-400'
                        }`}
                      >
                        {isSelected && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 mb-1">{code.icdCode}</p>
                      <p className="text-sm text-gray-600">{code.icdDescription}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {selectedCodes.length > 0 && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500">
            <p className="text-sm text-green-700 font-semibold mb-2">
              Selected ICD-10 Codes ({selectedCodes.length}):
            </p>
            <div className="space-y-1">
              {selectedCodes.map((code, index) => (
                <p key={index} className="text-xs text-green-700">
                  • {code.icdCode}: {code.icdDescription}
                </p>
              ))}
            </div>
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
            Back
          </button>
          <button
            onClick={handleConfirm}
            disabled={selectedCodes.length === 0}
            className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
          >
            Confirm Selection
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Module3_ICDCodeSelection;

