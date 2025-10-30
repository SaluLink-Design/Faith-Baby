import Papa from 'papaparse';
import { Condition, Medicine, Treatment, TreatmentTest } from './types';

export const parseConditionsCSV = (csvText: string): Condition[] => {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim()
  });

  const conditions: Condition[] = [];

  result.data.forEach((row: any) => {
    if (row['CHRONIC CONDITIONS'] && row['ICD-C0DE']) {
      conditions.push({
        chronicCondition: row['CHRONIC CONDITIONS'].trim(),
        icdCode: row['ICD-C0DE'].trim(),
        icdDescription: (row['ICD-CODE DESCRIPTION'] || '').trim()
      });
    }
  });

  return conditions;
};

export const parseMedicinesCSV = (csvText: string): Medicine[] => {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim()
  });

  const medicines: Medicine[] = [];

  result.data.forEach((row: any) => {
    if (row['CHRONIC DISEASE LIST CONDITION'] && row['MEDICINE NAME AND STRENGTH']) {
      medicines.push({
        chronicCondition: row['CHRONIC DISEASE LIST CONDITION'].trim(),
        cdaCore: (row['CDA FOR CORE, PRIORITY AND SAVER PLANS'] || '').trim(),
        cdaExecutive: (row['CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS'] || '').trim(),
        medicineClass: (row['MEDICINE CLASS'] || '').trim(),
        activeIngredient: (row['ACTIVE INGREDIENT'] || '').trim(),
        medicineName: row['MEDICINE NAME AND STRENGTH'].trim()
      });
    }
  });

  return medicines;
};

export const parseTreatmentsCSV = (csvText: string): Treatment[] => {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim()
  });

  const treatmentsMap: { [key: string]: Treatment } = {};

  result.data.forEach((row: any, index: number) => {
    if (index === 0) return;

    const condition = (row['CONDITION'] || '').trim();

    if (condition && condition !== 'PROCEDURE OR TEST DESCRIPTION') {
      if (!treatmentsMap[condition]) {
        treatmentsMap[condition] = {
          condition,
          diagnosticTests: [],
          ongoingTests: []
        };
      }

      const diagnosticDesc = (row['DIAGNOSTIC BASKET'] || '').trim();
      const diagnosticCode = (row['DIAGNOSTIC BASKET_1'] || '').trim();
      const diagnosticQty = parseInt(row['DIAGNOSTIC BASKET_2'] || '1');

      if (diagnosticDesc && diagnosticCode) {
        const existingDiagnostic = treatmentsMap[condition].diagnosticTests.find(
          t => t.code === diagnosticCode && t.description === diagnosticDesc
        );

        if (!existingDiagnostic) {
          treatmentsMap[condition].diagnosticTests.push({
            description: diagnosticDesc,
            code: diagnosticCode,
            numberOfTests: isNaN(diagnosticQty) ? 1 : diagnosticQty
          });
        }
      }

      const ongoingDesc = (row['ONGOING MANAGEMENT BASKET'] || '').trim();
      const ongoingCode = (row['ONGOING MANAGEMENT BASKET_1'] || '').trim();
      const ongoingQty = parseInt(row['ONGOING MANAGEMENT BASKET_2'] || '1');

      if (ongoingDesc && ongoingCode) {
        const existingOngoing = treatmentsMap[condition].ongoingTests.find(
          t => t.code === ongoingCode && t.description === ongoingDesc
        );

        if (!existingOngoing) {
          treatmentsMap[condition].ongoingTests.push({
            description: ongoingDesc,
            code: ongoingCode,
            numberOfTests: isNaN(ongoingQty) ? 1 : ongoingQty
          });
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

