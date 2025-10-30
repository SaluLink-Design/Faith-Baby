import { useState, useEffect } from 'react';
import Head from 'next/head';
import Module1_ClinicalNoteInput from '../components/Module1_ClinicalNoteInput';
import Module2_ConditionConfirmation from '../components/Module2_ConditionConfirmation';
import Module3_ICDCodeSelection from '../components/Module3_ICDCodeSelection';
import Module4_TreatmentProtocol from '../components/Module4_TreatmentProtocol';
import Module5_Documentation from '../components/Module5_Documentation';
import Module6_MedicationSelection from '../components/Module6_MedicationSelection';
import Module7_Registration from '../components/Module7_Registration';
import CaseSidebar from '../components/CaseSidebar';
import { CaseData, Condition, Medicine, Treatment } from '../lib/types';
import { parseConditionsCSV, parseMedicinesCSV, parseTreatmentsCSV, getConditionsByName, getMedicinesByCondition, getTreatmentByCondition } from '../lib/dataParser';

const HomePage = () => {
  const [currentModule, setCurrentModule] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Data states
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  // Case data state
  const [caseData, setCaseData] = useState<CaseData>({
    id: generateCaseId(),
    patientNote: '',
    extractedConditions: [],
    confirmedCondition: '',
    selectedICDCodes: [],
    selectedDiagnosticTests: [],
    selectedOngoingTests: [],
    testDocumentation: {},
    selectedMedicines: [],
    registrationNote: '',
    createdAt: new Date().toISOString()
  });

  const [savedCases, setSavedCases] = useState<CaseData[]>([]);

  // Load CSV data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [conditionsRes, medicinesRes, treatmentsRes] = await Promise.all([
          fetch('/Cardiovascular and Endocrine Conditions.csv'),
          fetch('/Cardiovascular and Endocrine Medicine.csv'),
          fetch('/Cardiovascular and Endocrine Treatments.csv')
        ]);

        const [conditionsText, medicinesText, treatmentsText] = await Promise.all([
          conditionsRes.text(),
          medicinesRes.text(),
          treatmentsRes.text()
        ]);

        setConditions(parseConditionsCSV(conditionsText));
        setMedicines(parseMedicinesCSV(medicinesText));
        setTreatments(parseTreatmentsCSV(treatmentsText));
      } catch (error) {
        console.error('Error loading CSV data:', error);
      }
    };

    loadData();

    // Load saved cases from localStorage
    const saved = localStorage.getItem('salulink_cases');
    if (saved) {
      setSavedCases(JSON.parse(saved));
    }
  }, []);

  // Module 1: Clinical Note Analysis
  const handleModule1Complete = (note: string, extractedConditions: string[]) => {
    setCaseData({
      ...caseData,
      patientNote: note,
      extractedConditions
    });
    setCurrentModule(2);
  };

  // Module 2: Condition Confirmation
  const handleModule2Complete = (condition: string) => {
    setCaseData({
      ...caseData,
      confirmedCondition: condition
    });
    setCurrentModule(3);
  };

  // Module 3: ICD Code Selection
  const handleModule3Complete = (selectedCodes: Condition[]) => {
    setCaseData({
      ...caseData,
      selectedICDCodes: selectedCodes
    });
    setCurrentModule(4);
  };

  // Module 4: Treatment Protocol
  const handleModule4Complete = (diagnostic: any[], ongoing: any[]) => {
    setCaseData({
      ...caseData,
      selectedDiagnosticTests: diagnostic,
      selectedOngoingTests: ongoing
    });
    setCurrentModule(5);
  };

  // Module 5: Documentation
  const handleModule5Complete = (documentation: any) => {
    setCaseData({
      ...caseData,
      testDocumentation: documentation
    });
    setCurrentModule(6);
  };

  // Module 6: Medication Selection
  const handleModule6Complete = (selectedMedicines: Medicine[]) => {
    setCaseData({
      ...caseData,
      selectedMedicines
    });
    setCurrentModule(7);
  };

  // Module 7: Save Case
  const handleModule7Save = (registrationNote: string) => {
    const finalCaseData = {
      ...caseData,
      registrationNote
    };
    
    const updatedCases = [...savedCases, finalCaseData];
    setSavedCases(updatedCases);
    localStorage.setItem('salulink_cases', JSON.stringify(updatedCases));
    
    alert('Case saved successfully!');
  };

  const handleLoadCase = (loadedCase: CaseData) => {
    setCaseData(loadedCase);
    setCurrentModule(7); // Go to final module to review
    setSidebarOpen(false);
  };

  const handleDeleteCase = (caseId: string) => {
    const updatedCases = savedCases.filter(c => c.id !== caseId);
    setSavedCases(updatedCases);
    localStorage.setItem('salulink_cases', JSON.stringify(updatedCases));
  };

  const handleNewCase = () => {
    setCaseData({
      id: generateCaseId(),
      patientNote: '',
      extractedConditions: [],
      confirmedCondition: '',
      selectedICDCodes: [],
      selectedDiagnosticTests: [],
      selectedOngoingTests: [],
      testDocumentation: {},
      selectedMedicines: [],
      registrationNote: '',
      createdAt: new Date().toISOString()
    });
    setCurrentModule(1);
  };

  // Get relevant data for current module
  const getICDCodes = () => getConditionsByName(conditions, caseData.confirmedCondition);
  const getCurrentMedicines = () => getMedicinesByCondition(medicines, caseData.confirmedCondition);
  const getCurrentTreatment = () => getTreatmentByCondition(treatments, caseData.confirmedCondition);

  return (
    <>
      <Head>
        <title>SaluLink Chronic Treatment App</title>
        <meta name="description" content="Automated chronic disease treatment management system" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="bg-primary-600 text-white rounded-lg p-2 mr-3">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">SaluLink</h1>
                  <p className="text-sm text-gray-600">Chronic Treatment Management</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleNewCase}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Case
                </button>
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  View Cases ({savedCases.length})
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4, 5, 6, 7].map((module) => (
                <div key={module} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      currentModule === module
                        ? 'bg-primary-600 text-white'
                        : currentModule > module
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {currentModule > module ? '✓' : module}
                  </div>
                  {module < 7 && (
                    <div
                      className={`w-8 h-1 mx-1 ${
                        currentModule > module ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-gray-600">Clinical Note</span>
              <span className="text-xs text-gray-600">Condition</span>
              <span className="text-xs text-gray-600">ICD-10</span>
              <span className="text-xs text-gray-600">Treatment</span>
              <span className="text-xs text-gray-600">Documentation</span>
              <span className="text-xs text-gray-600">Medication</span>
              <span className="text-xs text-gray-600">Export</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentModule === 1 && (
            <Module1_ClinicalNoteInput
              onComplete={handleModule1Complete}
              initialNote={caseData.patientNote}
            />
          )}

          {currentModule === 2 && (
            <Module2_ConditionConfirmation
              extractedConditions={caseData.extractedConditions}
              onConfirm={handleModule2Complete}
              onBack={() => setCurrentModule(1)}
            />
          )}

          {currentModule === 3 && (
            <Module3_ICDCodeSelection
              condition={caseData.confirmedCondition}
              icdCodes={getICDCodes()}
              onConfirm={handleModule3Complete}
              onBack={() => setCurrentModule(2)}
            />
          )}

          {currentModule === 4 && getCurrentTreatment() && (
            <Module4_TreatmentProtocol
              condition={caseData.confirmedCondition}
              diagnosticTests={getCurrentTreatment()!.diagnosticTests}
              ongoingTests={getCurrentTreatment()!.ongoingTests}
              onConfirm={handleModule4Complete}
              onBack={() => setCurrentModule(3)}
            />
          )}

          {currentModule === 5 && (
            <Module5_Documentation
              diagnosticTests={caseData.selectedDiagnosticTests}
              ongoingTests={caseData.selectedOngoingTests}
              onConfirm={handleModule5Complete}
              onBack={() => setCurrentModule(4)}
            />
          )}

          {currentModule === 6 && (
            <Module6_MedicationSelection
              condition={caseData.confirmedCondition}
              medicines={getCurrentMedicines()}
              onConfirm={handleModule6Complete}
              onBack={() => setCurrentModule(5)}
            />
          )}

          {currentModule === 7 && (
            <Module7_Registration
              caseData={caseData}
              onSave={handleModule7Save}
              onBack={() => setCurrentModule(6)}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm text-gray-600">
              © 2025 SaluLink Chronic Treatment App | Powered by ClinicalBERT & Authi 1.0
            </p>
          </div>
        </footer>
      </div>

      {/* Case Sidebar */}
      <CaseSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        savedCases={savedCases}
        onLoadCase={handleLoadCase}
        onDeleteCase={handleDeleteCase}
      />
    </>
  );
};

// Helper function to generate unique case ID
const generateCaseId = () => {
  return `CASE-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

export default HomePage;

