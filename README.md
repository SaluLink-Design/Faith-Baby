# SaluLink Chronic Treatment App

A comprehensive medical assistant system designed to automate clinical, coding, and compliance workflows for managing chronic disease patients within South African medical scheme frameworks.

## Features

### 7 Integrated Modules

1. **Clinical Note Input & Analysis** - ClinicalBERT-powered condition extraction
2. **Condition Confirmation** - AI-assisted diagnosis confirmation
3. **ICD-10 Code Selection** - Automated code mapping with Authi 1.0
4. **Treatment Protocol** - Scheme-approved diagnostic and management baskets
5. **Treatment Documentation** - Comprehensive test result documentation
6. **Medication Selection** - Plan-specific medication filtering
7. **Patient Registration & Export** - Complete claim generation and PDF export

## Supported Conditions

- Cardiac Failure
- Hypertension
- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI/ML**: ClinicalBERT (Hugging Face)
- **PDF Generation**: jsPDF
- **Data Management**: CSV parsing, LocalStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
cd "Faith Baby"
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment file and add your Hugging Face token:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Hugging Face API token:

```
NEXT_PUBLIC_HF_TOKEN=your_token_here
HF_TOKEN=your_token_here
```

4. Ensure CSV files are in the public directory:

- Cardiovascular and Endocrine Conditions.csv
- Cardiovascular and Endocrine Medicine.csv
- Cardiovascular and Endocrine Treatments.csv

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a New Case

1. Click "New Case" in the header
2. Enter patient clinical notes
3. Click "Analyze" to extract conditions
4. Follow the 7-module workflow
5. Export the final claim as PDF

### Managing Cases

- Click "View Cases" to open the sidebar
- Select a saved case to review or continue
- Delete unwanted cases with the trash icon

## Data Sources

The app uses three CSV datasets:

- **Conditions.csv** - ICD-10 codes mapped to chronic conditions
- **Medicines.csv** - Approved medications with CDA pricing
- **Treatments.csv** - Diagnostic and management protocols

## Architecture

```
pages/
  ├── index.tsx           # Main application with state management
  ├── _app.tsx            # Next.js app wrapper
  └── _document.tsx       # Document configuration

components/
  ├── Module1_ClinicalNoteInput.tsx
  ├── Module2_ConditionConfirmation.tsx
  ├── Module3_ICDCodeSelection.tsx
  ├── Module4_TreatmentProtocol.tsx
  ├── Module5_Documentation.tsx
  ├── Module6_MedicationSelection.tsx
  ├── Module7_Registration.tsx
  └── CaseSidebar.tsx

lib/
  ├── types.ts            # TypeScript interfaces
  ├── dataParser.ts       # CSV parsing utilities
  ├── clinicalBERT.ts     # AI condition extraction
  └── pdfExport.ts        # PDF generation
```

## PDF Export

The exported PDF includes:

- Patient clinical notes
- Confirmed chronic condition
- Selected ICD-10 codes with descriptions
- Diagnostic basket (tests and quantities)
- Ongoing management basket
- Test documentation and results
- Prescribed medications with CDA pricing
- Chronic medication registration note

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security & Privacy

- All case data is stored locally in browser localStorage
- No patient data is sent to external servers (except ClinicalBERT API)
- CSV data is loaded client-side

## Known Limitations

- ClinicalBERT requires internet connection and API token
- PDF generation is client-side only
- Limited to 5 predefined chronic conditions
- No multi-user support (single-device usage)

## Future Enhancements

- Backend API for case management
- Multi-condition support
- Real-time collaboration
- Integration with medical scheme APIs
- Mobile app version
- Advanced analytics dashboard

## Contributing

This is a proprietary application for SaluLink. For internal contributions, please contact the development team.

## License

Copyright © 2025 SaluLink. All rights reserved.

## Support

For technical support or questions, contact: <support@salulink.co.za>

---

**Built with ❤️ for South African healthcare professionals**
