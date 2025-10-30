import { useState } from 'react';
import { analyzeClinicalNote } from '../lib/clinicalBERT';

interface Module1Props {
  onComplete: (note: string, conditions: string[]) => void;
  initialNote?: string;
}

const Module1_ClinicalNoteInput = ({ onComplete, initialNote = '' }: Module1Props) => {
  const [note, setNote] = useState(initialNote);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!note.trim()) {
      setError('Please enter a clinical note before analyzing');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      const extractedConditions = await analyzeClinicalNote(note);
      
      if (extractedConditions.length === 0) {
        setError('No chronic conditions detected in the clinical note. Please review and try again.');
        setIsAnalyzing(false);
        return;
      }

      onComplete(note, extractedConditions);
    } catch (err) {
      setError('Failed to analyze clinical note. Please try again.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 1: Clinical Note Input
          </h2>
          <p className="text-gray-600">
            Enter the patient's clinical note below. ClinicalBERT will analyze the text to extract potential chronic conditions.
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Clinical Note
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter or paste patient clinical notes here...&#10;&#10;Example: Patient presents with symptoms of uncontrolled hypertension. BP reading 165/95. History of type 2 diabetes mellitus with HbA1c of 8.2%. Currently on metformin 850mg BD."
            className="w-full h-64 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 resize-none"
            disabled={isAnalyzing}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {note.length} characters
            </span>
            {note.length > 0 && (
              <button
                onClick={() => setNote('')}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Supported Conditions:</strong> Cardiac Failure, Hypertension, Diabetes Insipidus, Diabetes Mellitus Type 1, Diabetes Mellitus Type 2
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !note.trim()}
          className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing with ClinicalBERT...
            </>
          ) : (
            <>
              Analyze Clinical Note
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Module1_ClinicalNoteInput;

