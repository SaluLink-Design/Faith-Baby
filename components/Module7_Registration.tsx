import { useState } from 'react';
import { CaseData } from '../lib/types';
import { generateClaimPDF } from '../lib/pdfExport';

interface Module7Props {
  caseData: CaseData;
  onSave: (registrationNote: string) => void;
  onBack: () => void;
}

const Module7_Registration = ({ caseData, onSave, onBack }: Module7Props) => {
  const [registrationNote, setRegistrationNote] = useState(caseData.registrationNote || '');
  const [showPreview, setShowPreview] = useState(false);

  const handleSaveCase = () => {
    onSave(registrationNote);
  };

  const handleExportPDF = () => {
    const updatedCaseData = {
      ...caseData,
      registrationNote
    };
    generateClaimPDF(updatedCaseData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 7: Patient Registration & Claim Export
          </h2>
          <p className="text-gray-600">
            Finalize the chronic medication registration note and export the complete claim.
          </p>
        </div>

        {/* Case Summary */}
        <div className="mb-6 p-4 bg-primary-50 border-l-4 border-primary-500">
          <p className="text-sm text-primary-800 font-semibold mb-2">Case Summary</p>
          <div className="text-xs text-primary-700 space-y-1">
            <p>• Condition: {caseData.confirmedCondition}</p>
            <p>• ICD-10 Codes: {caseData.selectedICDCodes?.length || 0} selected</p>
            <p>• Diagnostic Tests: {caseData.selectedDiagnosticTests?.length || 0} selected</p>
            <p>• Ongoing Tests: {caseData.selectedOngoingTests?.length || 0} selected</p>
            <p>• Medications: {caseData.selectedMedicines?.length || 0} selected</p>
          </div>
        </div>

        {/* Registration Note */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Chronic Medication Registration Note
          </label>
          <textarea
            value={registrationNote}
            onChange={(e) => setRegistrationNote(e.target.value)}
            placeholder="Enter the chronic medication registration note for the medical scheme...&#10;&#10;Include: Diagnosis, clinical rationale, treatment plan, expected outcomes, and any relevant patient history or comorbidities."
            className="w-full h-48 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 resize-none"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {registrationNote.length} characters
            </span>
          </div>
        </div>

        {/* Preview Toggle */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="w-full mb-6 py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
        >
          {showPreview ? 'Hide' : 'Show'} Claim Preview
          <svg
            className={`ml-2 w-5 h-5 transform transition-transform ${showPreview ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Preview */}
        {showPreview && (
          <div className="mb-6 p-6 bg-gray-50 rounded-lg border-2 border-gray-300 max-h-96 overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Complete Claim Preview</h3>
            
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-gray-700">Clinical Note:</p>
                <p className="text-gray-600 mt-1">{caseData.patientNote}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-700">Confirmed Condition:</p>
                <p className="text-gray-800 font-bold mt-1">{caseData.confirmedCondition}</p>
              </div>

              {caseData.selectedICDCodes && caseData.selectedICDCodes.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-700">ICD-10 Codes:</p>
                  {caseData.selectedICDCodes.map((icd, idx) => (
                    <p key={idx} className="text-gray-600 mt-1">
                      • {icd.icdCode}: {icd.icdDescription}
                    </p>
                  ))}
                </div>
              )}

              {caseData.selectedDiagnosticTests && caseData.selectedDiagnosticTests.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-700">Diagnostic Basket:</p>
                  {caseData.selectedDiagnosticTests.map((test, idx) => (
                    <p key={idx} className="text-gray-600 mt-1">
                      • {test.description} (Code: {test.code}) - Qty: {test.numberOfTests}
                    </p>
                  ))}
                </div>
              )}

              {caseData.selectedOngoingTests && caseData.selectedOngoingTests.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-700">Ongoing Management:</p>
                  {caseData.selectedOngoingTests.map((test, idx) => (
                    <p key={idx} className="text-gray-600 mt-1">
                      • {test.description} (Code: {test.code}) - Qty: {test.numberOfTests}
                    </p>
                  ))}
                </div>
              )}

              {caseData.selectedMedicines && caseData.selectedMedicines.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-700">Selected Medications:</p>
                  {caseData.selectedMedicines.map((med, idx) => (
                    <p key={idx} className="text-gray-600 mt-1">
                      • {med.medicineName} ({med.activeIngredient})
                    </p>
                  ))}
                </div>
              )}

              {registrationNote && (
                <div>
                  <p className="font-semibold text-gray-700">Registration Note:</p>
                  <p className="text-gray-600 mt-1">{registrationNote}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="flex gap-4">
            <button
              onClick={handleSaveCase}
              disabled={!registrationNote.trim()}
              className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
            >
              <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              Save Case
            </button>
            <button
              onClick={handleExportPDF}
              disabled={!registrationNote.trim()}
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
            >
              <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export to PDF
            </button>
          </div>

          <button
            onClick={onBack}
            className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center"
          >
            <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Medication Selection
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                The exported PDF will contain all clinical data, ICD codes, treatment protocols, documentation, and medication information required for medical scheme submission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Module7_Registration;

