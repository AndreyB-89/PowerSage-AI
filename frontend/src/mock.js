// Mock data for energy optimization platform

export const mockBillAnalysis = {
  currentBill: {
    amount: 2847.50,
    currency: "UAH",
    period: "December 2024",
    consumption: 485,
    unit: "kWh",
    tariffPlan: "Standard Residential"
  },
  savingsAnalysis: {
    potentialSavings: {
      monthly: 854.25,
      annually: 10251,
      percentage: 30
    },
    recommendations: [
      {
        type: "Tariff Optimization",
        title: "Switch to Multi-Zone Tariff",
        savings: 341.50,
        description: "Optimize your usage during off-peak hours (23:00-07:00) for maximum savings",
        difficulty: "Easy",
        timeToImplement: "Immediate"
      },
      {
        type: "Peak Management",
        title: "Shift High-Consumption Activities",
        savings: 284.75,
        description: "Run washing machine, dishwasher during off-peak hours",
        difficulty: "Easy",
        timeToImplement: "This week"
      },
      {
        type: "Appliance Upgrade",
        title: "Replace Old Refrigerator",
        savings: 228,
        description: "Your 15-year-old refrigerator consumes 40% more energy than modern A+++ models",
        difficulty: "Medium",
        timeToImplement: "1-2 months"
      }
    ]
  },
  solarPotential: {
    rooftopArea: 45,
    suitabilityScore: 85,
    estimatedGeneration: 6200,
    annualSavings: 18600,
    paybackPeriod: 7.2,
    co2Reduction: 3.1
  }
};

export const mockAppliances = [
  {
    id: 1,
    name: "Samsung Refrigerator RF23R",
    category: "Refrigerator",
    energyRating: "B",
    yearlyConsumption: 320,
    estimatedAge: 15,
    efficiency: "Below Average",
    replacementSuggestion: {
      model: "LG A+++ Energy Efficient",
      yearlyConsumption: 180,
      potentialSavings: 420,
      upgradePrice: 15000
    }
  },
  {
    id: 2,
    name: "Bosch Washing Machine",
    category: "Washing Machine",
    energyRating: "A++",
    yearlyConsumption: 156,
    estimatedAge: 3,
    efficiency: "Good",
    replacementSuggestion: null
  },
  {
    id: 3,
    name: "Old Air Conditioner",
    category: "Air Conditioning",
    energyRating: "C",
    yearlyConsumption: 980,
    estimatedAge: 12,
    efficiency: "Poor",
    replacementSuggestion: {
      model: "Inverter AC A+++",
      yearlyConsumption: 520,
      potentialSavings: 1380,
      upgradePrice: 18000
    }
  }
];

export const mockFinancingOptions = [
  {
    provider: "RISE Green Fund",
    type: "Government Grant",
    interestRate: 0,
    maxAmount: 50000,
    term: "Up to 24 months",
    description: "0% interest funding for solar and energy efficiency upgrades",
    eligibility: "Ukrainian residents",
    approvalTime: "3-5 business days"
  },
  {
    provider: "PrivatBank",
    type: "Green Loan",
    interestRate: 8,
    maxAmount: 200000,
    term: "Up to 5 years",
    description: "Special rates for energy-efficient appliances and solar installations",
    eligibility: "Income verification required",
    approvalTime: "Same day"
  },
  {
    provider: "Monobank",
    type: "Eco Credit",
    interestRate: 12,
    maxAmount: 100000,
    term: "Up to 3 years",
    description: "Quick approval for green home improvements",
    eligibility: "Existing customers",
    approvalTime: "60 seconds"
  }
];

export const mockPartners = [
  { name: "Yasno", logo: "/api/placeholder/120/60", type: "Energy Provider" },
  { name: "RISE", logo: "/api/placeholder/120/60", type: "Government Fund" },
  { name: "PrivatBank", logo: "/api/placeholder/120/60", type: "Financial Partner" },
  { name: "Monobank", logo: "/api/placeholder/120/60", type: "Financial Partner" },
  { name: "DTEK", logo: "/api/placeholder/120/60", type: "Energy Company" },
  { name: "SolarEdge", logo: "/api/placeholder/120/60", type: "Solar Technology" }
];

export const mockUserSession = {
  sessionId: "session_" + Math.random().toString(36).substr(2, 9),
  startTime: new Date().toISOString(),
  variant: "cost-saving",
  interactions: []
};

// Simulate file upload processing
export const simulateFileUpload = (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        fileName: file.name,
        fileSize: file.size,
        uploadTime: new Date().toISOString(),
        processed: true
      });
    }, 2000);
  });
};

// Simulate OCR processing
export const simulateOCRProcessing = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockBillAnalysis);
    }, 3000);
  });
};