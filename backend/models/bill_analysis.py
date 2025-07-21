from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

class CurrentBill(BaseModel):
    amount: float
    currency: str = "UAH"
    period: str
    consumption: float  # kWh
    unit: str = "kWh"
    tariffPlan: str

class PotentialSavings(BaseModel):
    monthly: float  # UAH per month
    annually: float  # UAH per year
    percentage: float  # percentage reduction

class Recommendation(BaseModel):
    type: str  # "Tariff Optimization", "Peak Management", "Appliance Upgrade"
    title: str
    savings: float  # UAH per month
    description: str
    difficulty: str  # "Easy", "Medium", "Hard"
    timeToImplement: str

class SavingsAnalysis(BaseModel):
    potentialSavings: PotentialSavings
    recommendations: List[Recommendation]

class SolarPotential(BaseModel):
    rooftopArea: float  # m²
    suitabilityScore: float  # 0-100
    estimatedGeneration: float  # kWh/year
    annualSavings: float  # UAH/year
    paybackPeriod: float  # years
    co2Reduction: float  # tons/year

class BillAnalysis(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sessionId: str
    currentBill: CurrentBill
    savingsAnalysis: SavingsAnalysis
    solarPotential: SolarPotential
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

class BillAnalysisCreate(BaseModel):
    sessionId: str
    billAmount: float
    consumption: float
    period: str
    tariffPlan: str = "Standard Residential"