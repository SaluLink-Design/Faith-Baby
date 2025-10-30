import { CaseData } from '../lib/types';

interface CaseSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  savedCases: CaseData[];
  onLoadCase: (caseData: CaseData) => void;
  onDeleteCase: (caseId: string) => void;
}

const CaseSidebar = ({ isOpen, onClose, savedCases, onLoadCase, onDeleteCase }: CaseSidebarProps) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-primary-600">
            <h2 className="text-xl font-bold text-white">Saved Cases</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Case List */}
          <div className="flex-1 overflow-y-auto p-4">
            {savedCases.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500 text-sm">No saved cases yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedCases.map((caseData) => (
                  <div
                    key={caseData.id}
                    className="border-2 border-gray-300 rounded-lg p-4 hover:border-primary-500 transition-colors cursor-pointer"
                    onClick={() => onLoadCase(caseData)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">
                          {caseData.confirmedCondition || 'Untitled Case'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Case ID: {caseData.id}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCase(caseData.id);
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    <div className="text-xs text-gray-600 space-y-1">
                      <p>Date: {new Date(caseData.createdAt).toLocaleDateString('en-ZA')}</p>
                      <p>ICD Codes: {caseData.selectedICDCodes?.length || 0}</p>
                      <p>Medications: {caseData.selectedMedicines?.length || 0}</p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-primary-600 font-medium">
                        Click to load this case
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-600 text-center">
              Total Cases: {savedCases.length}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseSidebar;

