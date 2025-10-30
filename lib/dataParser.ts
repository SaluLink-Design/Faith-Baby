import { Condition, Medicine, Treatment, TreatmentTest } from './types';

export const parseConditionsCSV = (csvText: string): Condition[] => {
  const lines = csvText.split('\n').slice(1); // Skip header
  const conditions: Condition[] = [];

  lines.forEach(line => {
    if (line.trim()) {
      const parts = line.split(',');
      if (parts.length >= 3) {
        conditions.push({
          chronicCondition: parts[0]?.trim() || '',
          icdCode: parts[1]?.trim() || '',
          icdDescription: parts[2]?.trim() || ''
        });
      }
    }
  });

  return conditions;
};

export const parseMedicinesCSV = (csvText: string): Medicine[] => {
  const lines = csvText.split('\n').slice(1); // Skip header
  const medicines: Medicine[] = [];

  lines.forEach(line => {
    if (line.trim()) {
      const parts = line.split(',');
      if (parts.length >= 6) {
        medicines.push({
          chronicCondition: parts[0]?.trim() || '',
          cdaCore: parts[1]?.trim() || '',
          cdaExecutive: parts[2]?.trim() || '',
          medicineClass: parts[3]?.trim() || '',
          activeIngredient: parts[4]?.trim() || '',
          medicineName: parts[5]?.trim() || ''
        });
      }
    }
  });

  return medicines;
};

export const parseTreatmentsCSV = (csvText: string): Treatment[] => {
  const lines = csvText.split('\n').slice(2); // Skip headers
  const treatmentsMap: { [key: string]: Treatment } = {};

  lines.forEach(line => {
    if (line.trim()) {
      const parts = line.split(',');
      if (parts.length >= 3 && parts[0]?.trim()) {
        const condition = parts[0].trim();
        
        if (!treatmentsMap[condition]) {
          treatmentsMap[condition] = {
            condition,
            diagnosticTests: [],
            ongoingTests: []
          };
        }

        // Check if it's a diagnostic or ongoing test based on column position
        const description = parts[1]?.trim() || '';
        const code = parts[2]?.trim() || '';
        const numberOfTests = parseInt(parts[3]?.trim() || '1');

        if (description && code) {
          const test: TreatmentTest = {
            description,
            code,
            numberOfTests: isNaN(numberOfTests) ? 1 : numberOfTests
          };

          // If column 4 has data, it's diagnostic; if column 5+, it's ongoing
          const ongoingDescription = parts[4]?.trim() || '';
          
          if (ongoingDescription) {
            treatmentsMap[condition].ongoingTests.push({
              description: ongoingDescription,
              code: parts[5]?.trim() || '',
              numberOfTests: parseInt(parts[6]?.trim() || '1')
            });
          } else {
            treatmentsMap[condition].diagnosticTests.push(test);
          }
        }
      }
    }
  });

  return Object.values(treatmentsMap);
};

export const getConditionsByName = (conditions: Condition[], name: string): Condition[] => {
  return conditions.filter(c => c.chronicCondition === name);
};

export const getMedicinesByCondition = (medicines: Medicine[], condition: string): Medicine[] => {
  return medicines.filter(m => m.chronicCondition === condition);
};

export const getTreatmentByCondition = (treatments: Treatment[], condition: string): Treatment | undefined => {
  return treatments.find(t => t.condition === condition);
};

// Group medicines by class
export const groupMedicinesByClass = (medicines: Medicine[]): { [key: string]: Medicine[] } => {
  const grouped: { [key: string]: Medicine[] } = {};
  
  medicines.forEach(med => {
    if (!grouped[med.medicineClass]) {
      grouped[med.medicineClass] = [];
    }
    grouped[med.medicineClass].push(med);
  });

  return grouped;
};

