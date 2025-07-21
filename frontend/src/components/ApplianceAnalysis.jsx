import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Refrigerator } from "lucide-react";

const ApplianceAnalysis = ({ appliances }) => {
  const getEfficiencyColor = (efficiency) => {
    switch (efficiency.toLowerCase()) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'below average': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'poor': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEfficiencyIcon = (efficiency) => {
    switch (efficiency.toLowerCase()) {
      case 'excellent':
      case 'good': return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'below average': return <TrendingDown className="h-5 w-5 text-yellow-600" />;
      case 'poor': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default: return <TrendingUp className="h-5 w-5 text-gray-600" />;
    }
  };

  const getRatingScore = (rating) => {
    const scores = { 'A+++': 100, 'A++': 90, 'A+': 80, 'A': 70, 'B': 60, 'C': 50, 'D': 40 };
    return scores[rating] || 30;
  };

  const appliancesNeedingUpgrade = appliances.filter(a => a.replacementSuggestion);
  const totalUpgradeSavings = appliancesNeedingUpgrade.reduce((sum, a) => 
    sum + (a.replacementSuggestion?.potentialSavings || 0), 0
  );

  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <CardTitle>Your Appliance Efficiency Overview</CardTitle>
          <CardDescription>
            Analysis of your home appliances and upgrade recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {appliances.length}
              </div>
              <p className="text-sm text-gray-600">Appliances Analyzed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {appliancesNeedingUpgrade.length}
              </div>
              <p className="text-sm text-gray-600">Upgrade Opportunities</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {totalUpgradeSavings.toLocaleString()} UAH
              </div>
              <p className="text-sm text-gray-600">Annual Savings Potential</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appliances List */}
      <div className="grid md:grid-cols-1 gap-4">
        {appliances.map((appliance, index) => (
          <Card key={appliance.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Refrigerator className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{appliance.name}</CardTitle>
                    <CardDescription>
                      {appliance.category} • {appliance.estimatedAge} years old
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getEfficiencyColor(appliance.efficiency)}>
                  {getEfficiencyIcon(appliance.efficiency)}
                  {appliance.efficiency}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Current Performance */}
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Energy Rating</p>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="font-bold">
                      {appliance.energyRating}
                    </Badge>
                    <Progress value={getRatingScore(appliance.energyRating)} className="w-16" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Annual Consumption</p>
                  <p className="font-semibold">{appliance.yearlyConsumption} kWh</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Estimated Annual Cost</p>
                  <p className="font-semibold">
                    {(appliance.yearlyConsumption * 6).toLocaleString()} UAH
                  </p>
                </div>
              </div>

              {/* Upgrade Recommendation */}
              {appliance.replacementSuggestion ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-green-900 mb-1">Upgrade Recommendation</h4>
                      <p className="text-green-800 text-sm">{appliance.replacementSuggestion.model}</p>
                    </div>
                    <Badge className="bg-green-600 text-white">
                      Save {appliance.replacementSuggestion.potentialSavings} UAH/year
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">New Consumption:</p>
                      <p className="font-semibold text-green-700">
                        {appliance.replacementSuggestion.yearlyConsumption} kWh/year
                        <span className="text-green-600 ml-2">
                          ({Math.round(((appliance.yearlyConsumption - appliance.replacementSuggestion.yearlyConsumption) / appliance.yearlyConsumption) * 100)}% less)
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Upgrade Cost:</p>
                      <p className="font-semibold">
                        {appliance.replacementSuggestion.upgradePrice.toLocaleString()} UAH
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-green-200">
                    <div className="text-sm">
                      <span className="text-gray-600">Payback period: </span>
                      <span className="font-semibold">
                        {Math.round(appliance.replacementSuggestion.upgradePrice / appliance.replacementSuggestion.potentialSavings * 12)} months
                      </span>
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Find Financing Options
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-blue-600" />
                    <span className="text-blue-900 font-medium">
                      This appliance is performing well - no immediate upgrade needed
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upgrade Priority */}
      {appliancesNeedingUpgrade.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Upgrade Priority Recommendation</CardTitle>
            <CardDescription>
              Based on cost-effectiveness and energy savings potential
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {appliancesNeedingUpgrade
                .sort((a, b) => (b.replacementSuggestion.potentialSavings / b.replacementSuggestion.upgradePrice) - 
                              (a.replacementSuggestion.potentialSavings / a.replacementSuggestion.upgradePrice))
                .map((appliance, index) => (
                  <div key={appliance.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium">{appliance.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">
                        {appliance.replacementSuggestion.potentialSavings} UAH/year
                      </div>
                      <div className="text-xs text-gray-600">
                        ROI: {Math.round((appliance.replacementSuggestion.potentialSavings / appliance.replacementSuggestion.upgradePrice) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ApplianceAnalysis;