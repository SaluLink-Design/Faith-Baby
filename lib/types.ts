export interface Condition {
  chronicCondition: string;
  icdCode: string;
  icdDescription: string;
}

export interface Medicine {
  chronicCondition: string;
  cdaCore: string;
  cdaExecutive: string;
  medicineClass: string;
  activeIngredient: string;
  medicineName: string;
}

export interface Treatment {
  condition: string;
  diagnosticTests: TreatmentTest[];
  ongoingTests: TreatmentTest[];
  specialistCount?: number;
}

export interface TreatmentTest {
  description: string;
  code: string;
  numberOfTests: number;
}

export interface CaseData {
  id: string;
  patientNote: string;
  extractedConditions: string[];
  confirmedCondition: string;
  selectedICDCodes: Condition[];
  selectedDiagnosticTests: TreatmentTest[];
  selectedOngoingTests: TreatmentTest[];
  testDocumentation: { [key: string]: { notes: string; images: string[] } };
  selectedMedicines: Medicine[];
  registrationNote: string;
  createdAt: string;
}

export interface AppState {
  currentModule: number;
  caseData: CaseData;
  savedCases: CaseData[];
}

