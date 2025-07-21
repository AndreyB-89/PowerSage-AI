from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class ReplacementSuggestion(BaseModel):
    model: str
    yearlyConsumption: float  # kWh
    potentialSavings: float  # UAH/year
    upgradePrice: float  # UAH

class Appliance(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sessionId: str
    name: str
    category: str  # "Refrigerator", "Washing Machine", etc.
    energyRating: str  # "A+++", "B", "C", etc.
    yearlyConsumption: float  # kWh
    estimatedAge: int  # years
    efficiency: str  # "Excellent", "Good", "Below Average", "Poor"
    replacementSuggestion: Optional[ReplacementSuggestion] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class ApplianceCreate(BaseModel):
    sessionId: str
    name: str
    category: str
    energyRating: str
    yearlyConsumption: float
    estimatedAge: int