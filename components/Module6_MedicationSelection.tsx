import { useState } from 'react';
import { Medicine } from '../lib/types';
import { groupMedicinesByClass } from '../lib/dataParser';

interface Module6Props {
  condition: string;
  medicines: Medicine[];
  onConfirm: (selectedMedicines: Medicine[]) => void;
  onBack: () => void;
}

type PlanType = 'all' | 'core' | 'executive';

const Module6_MedicationSelection = ({ condition, medicines, onConfirm, onBack }: Module6Props) => {
  const [selectedMedicines, setSelectedMedicines] = useState<Medicine[]>([]);
  const [planFilter, setPlanFilter] = useState<PlanType>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const groupedMedicines = groupMedicinesByClass(medicines);

  const toggleMedicine = (medicine: Medicine) => {
    const isSelected = selectedMedicines.some(m => m.medicineName === medicine.medicineName);
    if (isSelected) {
      setSelectedMedicines(selectedMedicines.filter(m => m.medicineName !== medicine.medicineName));
    } else {
      setSelectedMedicines([...selectedMedicines, medicine]);
    }
  };

  const filterMedicines = (meds: Medicine[]) => {
    let filtered = meds;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(m =>
        m.medicineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply plan filter
    if (planFilter !== 'all') {
      filtered = filtered.filter(m => {
        const medName = m.medicineName.toLowerCase();
        const isExcluded = medName.includes('not available on keycare') ||
                          medName.includes('only executive and comprehensive');
        
        if (planFilter === 'core') {
          return !isExcluded;
        } else if (planFilter === 'executive') {
          return true; // Executive can access all
        }
        return true;
      });
    }

    return filtered;
  };

  const handleConfirm = () => {
    onConfirm(selectedMedicines);
  };

  const isExcluded = (medicine: Medicine) => {
    const medName = medicine.medicineName.toLowerCase();
    return medName.includes('not available on keycare') ||
           medName.includes('only executive and comprehensive');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Module 6: Medication Selection
          </h2>
          <p className="text-gray-600">
            Select appropriate medications based on the patient's medical scheme plan.
          </p>
        </div>

        <div className="mb-6 p-4 bg-primary-50 border-l-4 border-primary-500">
          <p className="text-sm text-primary-800 font-semibold">
            Condition: {condition}
          </p>
          <p className="text-xs text-primary-700 mt-1">
            Authi 1.0 has loaded {medicines.length} approved medication(s)
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by Plan Type
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setPlanFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  planFilter === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Plans
              </button>
              <button
                onClick={() => setPlanFilter('core')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  planFilter === 'core'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Core/Priority/Saver
              </button>
              <button
                onClick={() => setPlanFilter('executive')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  planFilter === 'executive'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Executive/Comprehensive
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Search Medications
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by medicine name or active ingredient..."
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>

        {/* Medication List */}
        <div className="mb-8 max-h-96 overflow-y-auto pr-2">
          {Object.entries(groupedMedicines).map(([medicineClass, meds]) => {
            const filteredMeds = filterMedicines(meds);
            
            if (filteredMeds.length === 0) return null;

            return (
              <div key={medicineClass} className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b-2 border-gray-300">
                  {medicineClass}
                </h3>
                <div className="space-y-2">
                  {filteredMeds.map((medicine, index) => {
                    const isSelected = selectedMedicines.some(m => m.medicineName === medicine.medicineName);
                    const excluded = isExcluded(medicine);

                    return (
                      <div
                        key={index}
                        onClick={() => !excluded && toggleMedicine(medicine)}
                        className={`p-3 border-2 rounded-lg transition-all duration-200 ${
                          excluded
                            ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'
                            : isSelected
                            ? 'border-primary-500 bg-primary-50 cursor-pointer'
                            : 'border-gray-300 bg-white cursor-pointer hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-start">
                          <div className="flex-shrink-0 mt-1">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              disabled={excluded}
                              onChange={() => {}}
                              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 disabled:opacity-50"
                            />
                          </div>
                          <div className="ml-3 flex-1">
                            <div className="flex justify-between">
                              <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                  {medicine.medicineName}
                                </p>
                                <p className="text-xs text-gray-600 mt-1">
                                  Active Ingredient: {medicine.activeIngredient}
                                </p>
                              </div>
                              <div className="text-right ml-4">
                                <p className="text-xs text-gray-600">
                                  Core/Priority/Saver: <span className="font-semibold">{medicine.cdaCore}</span>
                                </p>
                                <p className="text-xs text-gray-600">
                                  Executive/Comp: <span className="font-semibold">{medicine.cdaExecutive}</span>
                                </p>
                              </div>
                            </div>
                            {excluded && (
                              <p className="text-xs text-red-600 mt-1">
                                {medicine.medicineName.includes('Not available on KeyCare')
                                  ? '⚠ Not available on KeyCare plans'
                                  : '⚠ Only Executive and Comprehensive plans'}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selection Summary */}
        {selectedMedicines.length > 0 && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500">
            <p className="text-sm text-green-700 font-semibold mb-2">
              Selected Medications ({selectedMedicines.length}):
            </p>
            <div className="space-y-1">
              {selectedMedicines.map((med, index) => (
                <p key={index} className="text-xs text-green-700">
                  • {med.medicineName} ({med.activeIngredient})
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
            disabled={selectedMedicines.length === 0}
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

export default Module6_MedicationSelection;

