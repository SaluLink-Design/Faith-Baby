# SaluLink Project Structure

## 📁 Directory Overview

```
Faith Baby/
├── components/                    # React components for each module
│   ├── Module1_ClinicalNoteInput.tsx      # Clinical note input & analysis
│   ├── Module2_ConditionConfirmation.tsx  # Condition selection
│   ├── Module3_ICDCodeSelection.tsx       # ICD-10 code mapping
│   ├── Module4_TreatmentProtocol.tsx      # Treatment basket selection
│   ├── Module5_Documentation.tsx          # Test documentation
│   ├── Module6_MedicationSelection.tsx    # Medication selection
│   ├── Module7_Registration.tsx           # Patient registration & export
│   └── CaseSidebar.tsx                    # Saved cases sidebar
│
├── lib/                           # Utility libraries
│   ├── types.ts                   # TypeScript type definitions
│   ├── dataParser.ts              # CSV parsing utilities
│   ├── clinicalBERT.ts            # AI condition extraction
│   └── pdfExport.ts               # PDF generation logic
│
├── pages/                         # Next.js pages
│   ├── api/                       # API routes
│   │   └── analyze.ts             # Clinical note analysis endpoint
│   ├── index.tsx                  # Main application page
│   ├── _app.tsx                   # App wrapper
│   └── _document.tsx              # HTML document configuration
│
├── public/                        # Static assets
│   ├── Cardiovascular and Endocrine Conditions.csv
│   ├── Cardiovascular and Endocrine Medicine.csv
│   ├── Cardiovascular and Endocrine Treatments.csv
│   └── favicon.ico
│
├── styles/                        # Global styles
│   └── globals.css                # Tailwind CSS imports & custom styles
│
├── .gitignore                     # Git ignore rules
├── next.config.js                 # Next.js configuration
├── package.json                   # Dependencies and scripts
├── postcss.config.js              # PostCSS configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── setup.sh                       # Setup script
├── README.md                      # Main documentation
├── QUICKSTART.md                  # Quick start guide
└── PROJECT_STRUCTURE.md           # This file
```

## 🎯 Component Breakdown

### Module 1: Clinical Note Input

- **Purpose**: Capture patient clinical notes
- **Features**:
  - Text area for note input
  - ClinicalBERT integration for analysis
  - Character counter
  - Error handling
- **Output**: Patient note + extracted conditions

### Module 2: Condition Confirmation

- **Purpose**: Confirm primary chronic condition
- **Features**:
  - Radio button selection
  - Visual feedback for selection
  - Authi 1.0 activation indicator
- **Output**: Confirmed chronic condition

### Module 3: ICD-10 Code Selection

- **Purpose**: Select applicable ICD-10 codes
- **Features**:
  - Multi-select checkboxes
  - Code descriptions
  - Scrollable list
- **Output**: Selected ICD-10 codes array

### Module 4: Treatment Protocol

- **Purpose**: Select diagnostic and management tests
- **Features**:
  - Tabbed interface (Diagnostic / Ongoing)
  - Quantity adjustment
  - Checkbox selection
  - Summary display
- **Output**: Selected tests with quantities

### Module 5: Documentation

- **Purpose**: Document test results
- **Features**:
  - Per-test documentation
  - Image upload support
  - Progress indicator
  - Navigation between tests
- **Output**: Test documentation object

### Module 6: Medication Selection

- **Purpose**: Select scheme-approved medications
- **Features**:
  - Plan-based filtering
  - Search functionality
  - Medicine grouping by class
  - CDA pricing display
- **Output**: Selected medicines array

### Module 7: Registration & Export

- **Purpose**: Finalize and export claim
- **Features**:
  - Registration note editor
  - Claim preview
  - PDF export
  - Case saving
- **Output**: Complete case data + PDF

## 🔧 Utility Libraries

### types.ts

Defines TypeScript interfaces for:

- `Condition`: ICD-10 code data
- `Medicine`: Medication data
- `Treatment`: Test protocols
- `TreatmentTest`: Individual test data
- `CaseData`: Complete case information
- `AppState`: Application state

### dataParser.ts

Functions:

- `parseConditionsCSV()`: Parse conditions CSV
- `parseMedicinesCSV()`: Parse medicines CSV
- `parseTreatmentsCSV()`: Parse treatments CSV
- `getConditionsByName()`: Filter conditions
- `getMedicinesByCondition()`: Filter medicines
- `getTreatmentByCondition()`: Get treatment protocol
- `groupMedicinesByClass()`: Group medicines

### clinicalBERT.ts

Functions:

- `analyzeClinicalNote()`: Extract conditions from text
- `getSupportedConditions()`: Get list of supported conditions
- `extractConditionsKeywords()`: Keyword-based extraction fallback

### pdfExport.ts

Functions:

- `generateClaimPDF()`: Create and download PDF claim
- Includes formatting, headers, sections, and styling

## 🎨 Styling Approach

- **Framework**: Tailwind CSS
- **Philosophy**: Utility-first, inline styles
- **Color Scheme**:
  - Primary: Blue (#0ea5e9)
  - Success: Green (#7ED321)
  - Warning: Orange (#F5A623)
  - Error: Red (#D0021B)
- **Typography**: Inter font family
- **Responsiveness**: Mobile-first, desktop-optimized

## 💾 Data Flow

```
1. User Input (Module 1)
   ↓
2. ClinicalBERT Analysis
   ↓
3. Condition Confirmation (Module 2)
   ↓
4. Authi 1.0 Activation
   ↓
5. ICD-10 Mapping (Module 3)
   ↓
6. Treatment Protocol (Module 4)
   ↓
7. Documentation (Module 5)
   ↓
8. Medication Selection (Module 6)
   ↓
9. Registration & Export (Module 7)
   ↓
10. PDF Generation / Case Saving
```

## 🗄️ State Management

- **Pattern**: React Hooks (useState)
- **Storage**: LocalStorage for persistence
- **Structure**:

  ```typescript
  {
    currentModule: number,
    caseData: CaseData,
    savedCases: CaseData[]
  }
  ```

## 🔐 Security Considerations

- **Client-side storage**: All data in localStorage
- **No backend**: No database, no user accounts
- **API tokens**: Stored in .env files (not committed)
- **CSV access**: Public directory (read-only)

## 📊 CSV Data Structure

### Conditions.csv

```
CHRONIC CONDITIONS | ICD-CODE | ICD-CODE DESCRIPTION
```

### Medicine.csv

```
CHRONIC DISEASE | CDA CORE | CDA EXECUTIVE | MEDICINE CLASS | ACTIVE INGREDIENT | MEDICINE NAME
```

### Treatments.csv

```
CONDITION | DIAGNOSTIC TESTS | ONGOING TESTS | QUANTITIES | SPECIALIST COUNT
```

## 🚀 Build & Deployment

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

### Static Export (Optional)

```bash
npm run build
npm run export
```

## 🧪 Testing Workflow

1. Start app: `npm run dev`
2. Enter sample clinical note
3. Follow 7-module workflow
4. Verify each module's output
5. Export final PDF
6. Check saved cases in sidebar

## 📈 Performance Optimization

- CSV parsing: Client-side, cached in state
- Images: Base64 encoding for PDFs
- State updates: Batched with React
- PDF generation: Client-side with jsPDF

## 🔄 Extension Points

### Adding New Conditions

1. Update `clinicalBERT.ts` keywords
2. Add CSV entries
3. Test extraction logic

### Adding New Modules

1. Create component in `components/`
2. Update main app navigation
3. Add to progress bar
4. Update CaseData type

### Custom Styling

1. Edit `tailwind.config.js` for theme
2. Modify `globals.css` for global styles
3. Update component className props

---

**Last Updated**: October 30, 2025
