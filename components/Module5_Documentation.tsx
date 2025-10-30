import { useState } from 'react';
import { TreatmentTest } from '../lib/types';

interface Module5Props {
  diagnosticTests: TreatmentTest[];
  ongoingTests: TreatmentTest[];
  onConfirm: (documentation: { [key: string]: { notes: string; images: string[] } }) => void;
  onBack: () => void;
}

const Module5_Documentation = ({ diagnosticTests, ongoingTests, onConfirm, onBack }: Module5Props) => {
  const allTests = [...diagnosticTests, ...ongoingTests];
  const [documentation, setDocumentation] = useState<{ [key: string]: { notes: string; images: string[] } }>({});
  const [currentTestIndex, setCurrentTestIndex] = useState(0);

  const currentTest = allTests[currentTestIndex];
  const testKey = `${currentTest?.code}-${currentTest?.description}`;

  const updateNotes = (notes: string) => {
    setDocumentation({
      ...documentation,
      [testKey]: {
        notes,
        images: documentation[testKey]?.images || []
      }
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setDocumentation({
          ...documentation,
          [testKey]: {
            notes: documentation[testKey]?.notes || '',
            images: [...(documentation[testKey]?.images || []), imageData]
          }
        });
      };
      
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    const currentImages = documentation[testKey]?.images || [];
    setDocumentation({
      ...documentation,
      [testKey]: {
        notes: documentation[testKey]?.notes || '',
        images: currentImages.filter((_, i) => i !== index)
      }
    });
  };

  const goToNextTest = () => {
    if (currentTestIndex < allTests.length - 1) {
      setCurrentTestIndex(currentTestIndex + 1);
    }
  };

  const goToPreviousTest = () => {
    if (currentTestIndex > 0) {
      setCurrentTestIndex(currentTestIndex - 1);
    }
  };

  const handleConfirm = () => {
    onConfirm(documentation);
  };

  if (allTests.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <p className="text-center text-gray-600">No tests selected for documentation</p>
          <button onClick={onBack} className="mt-4 w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg">
            Back
          </button>
        </div>
      </div>
    );
  }

  const currentDoc = documentation[testKey] || { notes: '', images: [] };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 5: Treatment Documentation
          </h2>
          <p className="text-gray-600">
            Document outcomes and results for each selected test.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Test {currentTestIndex + 1} of {allTests.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(((currentTestIndex + 1) / allTests.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentTestIndex + 1) / allTests.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Test Info */}
        <div className="mb-6 p-4 bg-primary-50 border-l-4 border-primary-500">
          <p className="text-sm text-primary-800 font-semibold">
            {currentTest.description}
          </p>
          <p className="text-xs text-primary-700 mt-1">
            Code: {currentTest.code} | Quantity: {currentTest.numberOfTests}
          </p>
        </div>

        {/* Documentation Form */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Test Results / Notes
          </label>
          <textarea
            value={currentDoc.notes}
            onChange={(e) => updateNotes(e.target.value)}
            placeholder="Enter test results, observations, or notes here..."
            className="w-full h-32 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 resize-none"
          />
        </div>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Upload Images (Lab Results, Scans, etc.)
          </label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="mb-2 text-sm text-gray-500">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, PDF (MAX. 10MB)</p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*,.pdf"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {/* Uploaded Images */}
          {currentDoc.images.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              {currentDoc.images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border-2 border-gray-300"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-4 mb-4">
          <button
            onClick={goToPreviousTest}
            disabled={currentTestIndex === 0}
            className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
          >
            ← Previous Test
          </button>
          {currentTestIndex < allTests.length - 1 ? (
            <button
              onClick={goToNextTest}
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
            >
              Next Test →
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
            >
              Complete Documentation ✓
            </button>
          )}
        </div>

        <button
          onClick={onBack}
          className="w-full bg-gray-100 text-gray-600 py-2 px-4 rounded-lg text-sm hover:bg-gray-200 transition-colors duration-200"
        >
          Back to Treatment Protocol
        </button>
      </div>
    </div>
  );
};

export default Module5_Documentation;

