# SaluLink Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
cd "/Users/tjmoipolai/Documents/SaluLink App Building/Faith Baby"
npm install
```

Or use the setup script:

```bash
./setup.sh
```

### Step 2: Configure Environment (Optional)

If you want to use ClinicalBERT API:

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

2. Get a Hugging Face API token:
   - Go to https://huggingface.co/settings/tokens
   - Create a new token
   - Copy it to `.env.local`:
     ```
     NEXT_PUBLIC_HF_TOKEN=your_token_here
     HF_TOKEN=your_token_here
     ```

**Note**: The app works without an API token using keyword-based extraction.

### Step 3: Run the App

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 📖 Using the App

### Creating Your First Case

1. **Clinical Note Input** (Module 1)
   - Enter patient's clinical notes
   - Click "Analyze" to extract conditions
   - Example note:
     ```
     Patient presents with uncontrolled hypertension.
     BP reading 165/95. History of type 2 diabetes
     mellitus with HbA1c of 8.2%. Currently on
     metformin 850mg BD.
     ```

2. **Confirm Condition** (Module 2)
   - Select the primary chronic condition
   - Click "Confirm Condition"

3. **Select ICD-10 Codes** (Module 3)
   - Review auto-populated ICD-10 codes
   - Select applicable codes
   - Click "Confirm Selection"

4. **Treatment Protocol** (Module 4)
   - Review Diagnostic Basket tests
   - Review Ongoing Management tests
   - Adjust quantities as needed
   - Click "Confirm Treatment Protocol"

5. **Document Tests** (Module 5)
   - Add notes for each test
   - Upload lab results or images
   - Navigate through tests
   - Click "Complete Documentation"

6. **Select Medications** (Module 6)
   - Filter by plan type
   - Search for specific medications
   - Select appropriate medicines
   - Click "Confirm Selection"

7. **Export Claim** (Module 7)
   - Write chronic medication registration note
   - Review claim preview
   - Click "Save Case" to store locally
   - Click "Export to PDF" to generate claim

## 💡 Tips

### Supported Conditions
- Cardiac Failure
- Hypertension
- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

### Saving Cases
- Cases are automatically saved to browser localStorage
- Click "View Cases" to see all saved cases
- Click any case to reload and review
- Delete unwanted cases with the trash icon

### Medication Filtering
- **All Plans**: Shows all available medications
- **Core/Priority/Saver**: Excludes premium-only meds
- **Executive/Comprehensive**: Shows all including premium

### PDF Export
The exported PDF includes:
- Clinical notes
- Confirmed condition
- ICD-10 codes
- Diagnostic basket
- Ongoing management tests
- Test documentation
- Selected medications with pricing
- Registration note

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### CSV Files Not Loading
Make sure CSV files are in the `public/` directory:
```bash
ls -la public/*.csv
```

### TypeScript Errors
```bash
# Clean and rebuild
rm -rf .next
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📱 Browser Compatibility

Recommended browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎯 Next Steps

1. **Test with Sample Data**: Use the example clinical notes provided
2. **Explore All Modules**: Walk through the complete 7-module workflow
3. **Save a Case**: Create and save your first complete case
4. **Export PDF**: Generate a claim PDF and review the output
5. **Customize**: Modify styling or add new conditions as needed

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review component code in the `components/` directory
- Check browser console for error messages
- Ensure all CSV files are properly formatted

---

**Happy case management! 🏥**

