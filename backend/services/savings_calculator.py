from typing import List, Dict, Tuple
import math
from models.bill_analysis import (
    BillAnalysis, CurrentBill, SavingsAnalysis, PotentialSavings, 
    Recommendation, SolarPotential
)
from models.appliance import Appliance, ReplacementSuggestion

class SavingsCalculator:
    
    # Ukrainian electricity tariffs (UAH per kWh)
    STANDARD_TARIFF = 6.0  # Standard residential tariff
    MULTI_ZONE_DAY = 7.2   # Peak hours (07:00-23:00)
    MULTI_ZONE_NIGHT = 3.6  # Off-peak hours (23:00-07:00)
    
    # Solar and appliance efficiency constants
    SOLAR_GENERATION_FACTOR = 138  # kWh per m² per year in Ukraine
    SOLAR_COST_PER_KW = 1200  # USD per kW installed
    CO2_PER_KWH = 0.0005  # tons CO2 per kWh
    
    @classmethod
    def calculate_savings(cls, session_id: str, bill_amount: float, consumption: float, 
                         period: str, appliances: List[Appliance] = None) -> BillAnalysis:
        """
        Main savings calculation function
        """
        
        # Create current bill
        current_bill = CurrentBill(
            amount=bill_amount,
            consumption=consumption,
            period=period,
            tariffPlan="Standard Residential"
        )
        
        # Calculate tariff optimization savings
        tariff_savings = cls._calculate_tariff_savings(consumption)
        
        # Calculate peak management savings
        peak_savings = cls._calculate_peak_management_savings(consumption)
        
        # Calculate appliance upgrade savings
        appliance_savings = cls._calculate_appliance_savings(appliances or [])
        
        # Generate recommendations
        recommendations = cls._generate_recommendations(tariff_savings, peak_savings, appliance_savings)
        
        # Calculate total savings
        total_monthly = sum(rec.savings for rec in recommendations)
        total_annually = total_monthly * 12
        savings_percentage = min(round((total_monthly / bill_amount) * 100), 35)  # Cap at 35%
        
        # Create savings analysis
        savings_analysis = SavingsAnalysis(
            potentialSavings=PotentialSavings(
                monthly=total_monthly,
                annually=total_annually,
                percentage=savings_percentage
            ),
            recommendations=recommendations
        )
        
        # Calculate solar potential (simplified)
        solar_potential = cls._calculate_solar_potential(consumption)
        
        return BillAnalysis(
            sessionId=session_id,
            currentBill=current_bill,
            savingsAnalysis=savings_analysis,
            solarPotential=solar_potential
        )
    
    @classmethod
    def _calculate_tariff_savings(cls, consumption: float) -> float:
        """
        Calculate savings from switching to multi-zone tariff
        Assumes 30% night usage, 70% day usage
        """
        night_consumption = consumption * 0.3
        day_consumption = consumption * 0.7
        
        # Current cost (standard tariff)
        current_cost = consumption * cls.STANDARD_TARIFF
        
        # Multi-zone cost
        multi_zone_cost = (night_consumption * cls.MULTI_ZONE_NIGHT + 
                          day_consumption * cls.MULTI_ZONE_DAY)
        
        # Monthly savings
        monthly_savings = max(0, current_cost - multi_zone_cost)
        return round(monthly_savings, 2)
    
    @classmethod
    def _calculate_peak_management_savings(cls, consumption: float) -> float:
        """
        Calculate savings from shifting usage to off-peak hours
        Additional 10% of consumption can be shifted
        """
        shiftable_consumption = consumption * 0.1
        savings_per_kwh = cls.MULTI_ZONE_DAY - cls.MULTI_ZONE_NIGHT
        monthly_savings = shiftable_consumption * savings_per_kwh
        return round(monthly_savings, 2)
    
    @classmethod
    def _calculate_appliance_savings(cls, appliances: List[Appliance]) -> float:
        """
        Calculate total monthly savings from appliance upgrades
        """
        total_savings = 0
        for appliance in appliances:
            if appliance.replacementSuggestion:
                annual_savings = appliance.replacementSuggestion.potentialSavings
                total_savings += annual_savings / 12  # Convert to monthly
        return round(total_savings, 2)
    
    @classmethod
    def _generate_recommendations(cls, tariff_savings: float, peak_savings: float, 
                                appliance_savings: float) -> List[Recommendation]:
        """
        Generate prioritized recommendations
        """
        recommendations = []
        
        # Tariff optimization recommendation
        if tariff_savings > 0:
            recommendations.append(Recommendation(
                type="Tariff Optimization",
                title="Switch to Multi-Zone Tariff",
                savings=tariff_savings,
                description="Optimize your usage during off-peak hours (23:00-07:00) for maximum savings",
                difficulty="Easy",
                timeToImplement="Immediate"
            ))
        
        # Peak management recommendation
        if peak_savings > 0:
            recommendations.append(Recommendation(
                type="Peak Management",
                title="Shift High-Consumption Activities",
                savings=peak_savings,
                description="Run washing machine, dishwasher during off-peak hours",
                difficulty="Easy",
                timeToImplement="This week"
            ))
        
        # Appliance upgrade recommendation
        if appliance_savings > 0:
            recommendations.append(Recommendation(
                type="Appliance Upgrade",
                title="Replace Energy-Inefficient Appliances",
                savings=appliance_savings,
                description="Upgrade old appliances to modern A+++ energy-efficient models",
                difficulty="Medium",
                timeToImplement="1-2 months"
            ))
        
        return recommendations
    
    @classmethod
    def _calculate_solar_potential(cls, monthly_consumption: float) -> SolarPotential:
        """
        Simplified solar potential calculation
        """
        annual_consumption = monthly_consumption * 12
        
        # Assume typical Ukrainian home rooftop
        rooftop_area = 45.0
        suitability_score = 85.0  # Good solar potential in Ukraine
        
        # Calculate generation potential
        estimated_generation = rooftop_area * cls.SOLAR_GENERATION_FACTOR
        
        # Calculate savings (assume 80% of generation offsets consumption)
        offset_consumption = min(annual_consumption, estimated_generation * 0.8)
        annual_savings = offset_consumption * cls.STANDARD_TARIFF
        
        # Simple payback calculation
        system_cost_usd = (estimated_generation / 1000) * cls.SOLAR_COST_PER_KW
        system_cost_uah = system_cost_usd * 41  # Approximate USD to UAH
        payback_period = system_cost_uah / annual_savings if annual_savings > 0 else 999
        
        # CO2 reduction
        co2_reduction = offset_consumption * cls.CO2_PER_KWH
        
        return SolarPotential(
            rooftopArea=rooftop_area,
            suitabilityScore=suitability_score,
            estimatedGeneration=round(estimated_generation),
            annualSavings=round(annual_savings),
            paybackPeriod=round(payback_period, 1),
            co2Reduction=round(co2_reduction, 1)
        )
    
    @classmethod
    def analyze_appliance(cls, session_id: str, name: str, category: str, 
                         energy_rating: str, consumption: float, age: int) -> Appliance:
        """
        Analyze individual appliance and suggest upgrades
        """
        
        # Determine efficiency based on age and rating
        efficiency = cls._determine_efficiency(energy_rating, age)
        
        # Generate replacement suggestion if needed
        replacement = None
        if efficiency in ["Below Average", "Poor"]:
            replacement = cls._generate_replacement_suggestion(category, consumption, energy_rating)
        
        return Appliance(
            sessionId=session_id,
            name=name,
            category=category,
            energyRating=energy_rating,
            yearlyConsumption=consumption,
            estimatedAge=age,
            efficiency=efficiency,
            replacementSuggestion=replacement
        )
    
    @classmethod
    def _determine_efficiency(cls, rating: str, age: int) -> str:
        """
        Determine appliance efficiency based on rating and age
        """
        rating_scores = {
            "A+++": 100, "A++": 90, "A+": 80, "A": 70, 
            "B": 60, "C": 50, "D": 40, "E": 30
        }
        
        base_score = rating_scores.get(rating, 30)
        
        # Age penalty (1 point per year after 5 years)
        age_penalty = max(0, age - 5)
        final_score = max(0, base_score - age_penalty)
        
        if final_score >= 80:
            return "Excellent"
        elif final_score >= 70:
            return "Good"
        elif final_score >= 50:
            return "Below Average"
        else:
            return "Poor"
    
    @classmethod
    def _generate_replacement_suggestion(cls, category: str, current_consumption: float, 
                                       current_rating: str) -> ReplacementSuggestion:
        """
        Generate appliance replacement suggestions
        """
        # Typical upgrade improvements by category
        improvement_factors = {
            "Refrigerator": 0.4,  # 40% less consumption
            "Washing Machine": 0.3,
            "Dishwasher": 0.35,
            "Air Conditioning": 0.45,
            "Default": 0.3
        }
        
        # Typical prices by category (UAH)
        typical_prices = {
            "Refrigerator": 15000,
            "Washing Machine": 12000,
            "Dishwasher": 14000,
            "Air Conditioning": 18000,
            "Default": 10000
        }
        
        improvement = improvement_factors.get(category, improvement_factors["Default"])
        price = typical_prices.get(category, typical_prices["Default"])
        
        new_consumption = current_consumption * (1 - improvement)
        consumption_savings = current_consumption - new_consumption
        annual_savings = consumption_savings * cls.STANDARD_TARIFF
        
        model_name = f"Modern A+++ {category}"
        
        return ReplacementSuggestion(
            model=model_name,
            yearlyConsumption=round(new_consumption),
            potentialSavings=round(annual_savings),
            upgradePrice=price
        )