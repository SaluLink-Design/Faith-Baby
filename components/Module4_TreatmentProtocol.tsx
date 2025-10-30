import { useState } from 'react';
import { TreatmentTest } from '../lib/types';

interface Module4Props {
  condition: string;
  diagnosticTests: TreatmentTest[];
  ongoingTests: TreatmentTest[];
  onConfirm: (diagnostic: TreatmentTest[], ongoing: TreatmentTest[]) => void;
  onBack: () => void;
}

const Module4_TreatmentProtocol = ({ 
  condition, 
  diagnosticTests, 
  ongoingTests, 
  onConfirm, 
  onBack 
}: Module4Props) => {
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'ongoing'>('diagnostic');
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<TreatmentTest[]>([...diagnosticTests]);
  const [selectedOngoing, setSelectedOngoing] = useState<TreatmentTest[]>([...ongoingTests]);

  const toggleDiagnosticTest = (test: TreatmentTest) => {
    const exists = selectedDiagnostic.find(t => t.code === test.code);
    if (exists) {
      setSelectedDiagnostic(selectedDiagnostic.filter(t => t.code !== test.code));
    } else {
      setSelectedDiagnostic([...selectedDiagnostic, test]);
    }
  };

  const toggleOngoingTest = (test: TreatmentTest) => {
    const exists = selectedOngoing.find(t => t.code === test.code);
    if (exists) {
      setSelectedOngoing(selectedOngoing.filter(t => t.code !== test.code));
    } else {
      setSelectedOngoing([...selectedOngoing, test]);
    }
  };

  const updateTestQuantity = (test: TreatmentTest, quantity: number, type: 'diagnostic' | 'ongoing') => {
    if (type === 'diagnostic') {
      setSelectedDiagnostic(
        selectedDiagnostic.map(t =>
          t.code === test.code ? { ...t, numberOfTests: quantity } : t
        )
      );
    } else {
      setSelectedOngoing(
        selectedOngoing.map(t =>
          t.code === test.code ? { ...t, numberOfTests: quantity } : t
        )
      );
    }
  };

  const handleConfirm = () => {
    onConfirm(selectedDiagnostic, selectedOngoing);
  };

  const isTestSelected = (test: TreatmentTest, type: 'diagnostic' | 'ongoing') => {
    const list = type === 'diagnostic' ? selectedDiagnostic : selectedOngoing;
    return list.some(t => t.code === test.code);
  };

  const getTestQuantity = (test: TreatmentTest, type: 'diagnostic' | 'ongoing') => {
    const list = type === 'diagnostic' ? selectedDiagnostic : selectedOngoing;
    const found = list.find(t => t.code === test.code);
    return found?.numberOfTests || test.numberOfTests;
  };

  const renderTestList = (tests: TreatmentTest[], type: 'diagnostic' | 'ongoing') => (
    <div className="space-y-3">
      {tests.map((test, index) => {
        const isSelected = isTestSelected(test, type);
        const quantity = getTestQuantity(test, type);
        
        return (
          <div
            key={index}
            className={`p-4 border-2 rounded-lg transition-all duration-200 ${
              isSelected
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 bg-white'
            }`}
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => type === 'diagnostic' ? toggleDiagnosticTest(test) : toggleOngoingTest(test)}
                  className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
              </div>
              <div className="ml-3 flex-1">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{test.description}</p>
                    <p className="text-sm text-gray-600 mt-1">Code: {test.code}</p>
                  </div>
                  <div className="ml-4 flex items-center">
                    <label className="text-sm text-gray-600 mr-2">Quantity:</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={quantity}
                      onChange={(e) => updateTestQuantity(test, parseInt(e.target.value) || 1, type)}
                      disabled={!isSelected}
                      className="w-16 px-2 py-1 border border-gray-300 rounded text-center disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {tests.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No tests available for this category
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 4: Treatment Protocol
          </h2>
          <p className="text-gray-600">
            Select and configure diagnostic and ongoing management tests for this condition.
          </p>
        </div>

        <div className="mb-6 p-4 bg-primary-50 border-l-4 border-primary-500">
          <p className="text-sm text-primary-800 font-semibold">
            Condition: {condition}
          </p>
          <p className="text-xs text-primary-700 mt-1">
            Authi 1.0 has loaded scheme-approved treatment protocols
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-300 mb-6">
          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`flex-1 py-3 px-4 font-semibold text-center transition-colors duration-200 ${
              activeTab === 'diagnostic'
                ? 'border-b-2 border-primary-500 text-primary-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Diagnostic Basket
            <span className="ml-2 px-2 py-1 text-xs rounded-full bg-gray-200">
              {selectedDiagnostic.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`flex-1 py-3 px-4 font-semibold text-center transition-colors duration-200 ${
              activeTab === 'ongoing'
                ? 'border-b-2 border-primary-500 text-primary-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Ongoing Management
            <span className="ml-2 px-2 py-1 text-xs rounded-full bg-gray-200">
              {selectedOngoing.length}
            </span>
          </button>
        </div>

        {/* Test Lists */}
        <div className="mb-8 max-h-96 overflow-y-auto pr-2">
          {activeTab === 'diagnostic' && renderTestList(diagnosticTests, 'diagnostic')}
          {activeTab === 'ongoing' && renderTestList(ongoingTests, 'ongoing')}
        </div>

        {/* Summary */}
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500">
          <p className="text-sm text-blue-700 font-semibold mb-2">
            Selection Summary:
          </p>
          <div className="text-xs text-blue-700">
            <p>• Diagnostic Tests: {selectedDiagnostic.length} selected</p>
            <p>• Ongoing Management: {selectedOngoing.length} selected</p>
            <p>• Total Tests: {selectedDiagnostic.length + selectedOngoing.length}</p>
          </div>
        </div>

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
            disabled={selectedDiagnostic.length === 0 && selectedOngoing.length === 0}
            className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
          >
            Confirm Treatment Protocol
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Module4_TreatmentProtocol;

