# API Contracts - EnergyAgent Backend

## Overview
This document defines the API contracts for integrating the EnergyAgent frontend with the backend savings calculator functionality.

## Current Mock Data (Frontend)
Currently, the frontend uses mock data from `/src/mock.js`:
- `mockBillAnalysis` - Contains current bill info and savings analysis
- `mockAppliances` - Appliance efficiency data and upgrade recommendations
- `mockFinancingOptions` - Available financing options
- `mockPartners` - Partner logos and information

## Required Backend Models

### 1. BillAnalysis Model
```javascript
{
  _id: ObjectId,
  userId: String, // Session ID
  currentBill: {
    amount: Number, // in UAH
    currency: String, // "UAH"
    period: String, // "December 2024"
    consumption: Number, // kWh
    unit: String, // "kWh"
    tariffPlan: String // "Standard Residential"
  },
  savingsAnalysis: {
    potentialSavings: {
      monthly: Number, // UAH per month
      annually: Number, // UAH per year
      percentage: Number // 30
    },
    recommendations: [{
      type: String, // "Tariff Optimization", "Peak Management", "Appliance Upgrade"
      title: String,
      savings: Number, // UAH per month
      description: String,
      difficulty: String, // "Easy", "Medium", "Hard"
      timeToImplement: String
    }]
  },
  solarPotential: {
    rooftopArea: Number, // m²
    suitabilityScore: Number, // 0-100
    estimatedGeneration: Number, // kWh/year
    annualSavings: Number, // UAH/year
    paybackPeriod: Number, // years
    co2Reduction: Number // tons/year
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 2. FileUpload Model
```javascript
{
  _id: ObjectId,
  sessionId: String,
  fileName: String,
  fileSize: Number,
  fileType: String, // "bill" or "appliance"
  filePath: String, // Server storage path
  processed: Boolean,
  createdAt: Date
}
```

### 3. Appliance Model
```javascript
{
  _id: ObjectId,
  sessionId: String,
  name: String,
  category: String, // "Refrigerator", "Washing Machine", etc.
  energyRating: String, // "A+++", "B", "C", etc.
  yearlyConsumption: Number, // kWh
  estimatedAge: Number, // years
  efficiency: String, // "Excellent", "Good", "Poor"
  replacementSuggestion: {
    model: String,
    yearlyConsumption: Number,
    potentialSavings: Number, // UAH/year
    upgradePrice: Number // UAH
  } || null,
  createdAt: Date
}
```

## Required API Endpoints

### 1. File Upload & Processing
```
POST /api/upload
Body: FormData with files
Response: {
  success: Boolean,
  files: [{ fileName, fileSize, fileType, processed }],
  sessionId: String
}
```

### 2. Bill Analysis
```
POST /api/analyze
Body: { sessionId: String, files: Array }
Response: {
  success: Boolean,
  analysisId: String,
  billAnalysis: BillAnalysisModel,
  appliances: [ApplianceModel]
}
```

### 3. Get Analysis Results
```
GET /api/analysis/:sessionId
Response: {
  billAnalysis: BillAnalysisModel,
  appliances: [ApplianceModel],
  files: [FileUploadModel]
}
```

### 4. Savings Calculator
```
POST /api/calculate-savings
Body: {
  sessionId: String,
  billData: Object,
  applianceData: Array,
  userPreferences: Object
}
Response: {
  totalSavings: Number,
  recommendations: Array,
  priorityOrder: Array
}
```

## Frontend Integration Points

### Replace Mock Functions
1. Replace `simulateFileUpload()` with actual API call to `/api/upload`
2. Replace `simulateOCRProcessing()` with actual API call to `/api/analyze`
3. Update Dashboard to fetch from `/api/analysis/:sessionId` instead of mock data

### Key Integration Files
- `/src/components/BillUpload.jsx` - Handle file uploads
- `/src/components/Dashboard.jsx` - Fetch and display analysis results
- `/src/components/SavingsRecommendations.jsx` - Display calculated savings
- `/src/components/ApplianceAnalysis.jsx` - Show appliance recommendations

### API Client Setup
Create `/src/services/api.js`:
```javascript
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const uploadFiles = async (files, sessionId) => { ... }
export const analyzeData = async (sessionId) => { ... }
export const getAnalysis = async (sessionId) => { ... }
export const calculateSavings = async (data) => { ... }
```

## Backend Implementation Priority
1. File upload handling with temporary storage
2. Basic savings calculation algorithm
3. MongoDB models and data persistence
4. OCR processing simulation (for now)
5. Solar potential calculation logic

## Notes
- Use multer for file uploads
- Implement basic savings calculations based on tariff optimization
- Store session data for 24 hours initially
- All currency should be in UAH
- Focus on Ukrainian market specifics (Yasno integration)