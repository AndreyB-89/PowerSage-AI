import React, { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { ArrowLeft, TrendingUp, TrendingDown, Zap, Home, DollarSign, Leaf, Calendar, Settings, Download, Share2 } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { getAnalysis } from '../services/api';
import SavingsRecommendations from './SavingsRecommendations';
import ApplianceAnalysis from './ApplianceAnalysis';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);
  const [appliances, setAppliances] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAnalysis = async () => {
      try {
        const sessionId = sessionStorage.getItem('currentSessionId');
        if (!sessionId) {
          navigate('/');
          return;
        }

        const data = await getAnalysis(sessionId);
        setAnalysis(data.billAnalysis);
        setAppliances(data.appliances || []);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load analysis:', error);
        setError('Failed to load analysis data');
        setLoading(false);
      }
    };

    loadAnalysis();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4 animate-pulse" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Your Energy Analysis</h2>
          <p className="text-gray-600">Preparing your personalized dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analysis Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'No analysis data available'}</p>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Start New Analysis
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-yellow-600"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                New Analysis
              </Button>
              <div className="flex items-center space-x-2">
                <Zap className="h-6 w-6 text-yellow-600" />
                <span className="text-xl font-bold text-gray-900">EnergyAgent</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Key Metrics */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Energy Analysis Results
          </h1>
          <p className="text-gray-600">
            Analysis completed for {analysis.currentBill.period} • Based on your Yasno electricity bill
          </p>
        </div>

        {/* Key Savings Alert */}
        <Alert className="mb-8 border-yellow-200 bg-yellow-50">
          <TrendingUp className="h-5 w-5 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Great news!</strong> We found you can save up to <strong>{analysis.savingsAnalysis.potentialSavings.monthly} UAH per month</strong> ({analysis.savingsAnalysis.potentialSavings.percentage}% reduction) with our recommendations.
          </AlertDescription>
        </Alert>

        {/* Current Bill Overview */}
        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Current Bill</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {analysis.currentBill.amount.toLocaleString()} UAH
              </div>
              <p className="text-sm text-gray-600">
                {analysis.currentBill.consumption} kWh • {analysis.currentBill.period}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Potential Monthly Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                -{analysis.savingsAnalysis.potentialSavings.monthly} UAH
              </div>
              <p className="text-sm text-gray-600">
                {analysis.savingsAnalysis.potentialSavings.percentage}% reduction
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Annual Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {analysis.savingsAnalysis.potentialSavings.annually.toLocaleString()} UAH
              </div>
              <p className="text-sm text-gray-600">
                Per year with optimizations
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Solar Potential</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {analysis.solarPotential.suitabilityScore}%
              </div>
              <p className="text-sm text-gray-600">
                Rooftop suitability score
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="recommendations" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recommendations" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span>Savings Tips</span>
            </TabsTrigger>
            <TabsTrigger value="appliances" className="flex items-center space-x-2">
              <Home className="h-4 w-4" />
              <span>Appliances</span>
            </TabsTrigger>
            <TabsTrigger value="solar" className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Solar Analysis</span>
            </TabsTrigger>
            <TabsTrigger value="financing" className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4" />
              <span>Financing</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <SavingsRecommendations recommendations={analysis.savingsAnalysis.recommendations} />
          </TabsContent>

          <TabsContent value="appliances" className="space-y-6">
            <ApplianceAnalysis appliances={appliances} />
          </TabsContent>

          <TabsContent value="solar" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Solar Installation Potential</CardTitle>
                  <CardDescription>
                    Analysis of your rooftop for solar panel installation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Rooftop Suitability</span>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      {analysis.solarPotential.suitabilityScore}% Excellent
                    </Badge>
                  </div>
                  <Progress value={analysis.solarPotential.suitabilityScore} className="w-full" />
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div>
                      <p className="text-sm text-gray-600">Available Area</p>
                      <p className="font-semibold">{analysis.solarPotential.rooftopArea} m²</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Annual Generation</p>
                      <p className="font-semibold">{analysis.solarPotential.estimatedGeneration.toLocaleString()} kWh</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Solar Financial Benefits</CardTitle>
                  <CardDescription>
                    Projected savings and payback period
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Annual Savings</span>
                      <span className="font-semibold text-yellow-600">
                        {analysis.solarPotential.annualSavings.toLocaleString()} UAH
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Payback Period</span>
                      <span className="font-semibold">
                        {analysis.solarPotential.paybackPeriod} years
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">CO₂ Reduction</span>
                      <span className="font-semibold text-yellow-600">
                        {analysis.solarPotential.co2Reduction} tons/year
                      </span>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-orange-600 hover:bg-orange-700">
                    <Zap className="mr-2 h-4 w-4" />
                    Schedule Solar Consultation
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Alert>
              <Leaf className="h-4 w-4" />
              <AlertDescription>
                <strong>Environmental Impact:</strong> Installing solar panels would eliminate approximately {analysis.solarPotential.co2Reduction} tons of CO₂ emissions annually - equivalent to planting {Math.round(analysis.solarPotential.co2Reduction * 23)} trees!
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="financing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommended Financing Options</CardTitle>
                <CardDescription>
                  Based on your potential savings and upgrade costs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">RISE Green Fund</CardTitle>
                        <Badge className="bg-yellow-600 text-white">Recommended</Badge>
                      </div>
                      <CardDescription>0% interest funding for solar and energy efficiency upgrades</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Interest Rate:</span>
                          <span className="font-semibold">FREE</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Max Amount:</span>
                          <span className="font-semibold">50,000 UAH</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Approval Time:</span>
                          <span className="font-semibold">3-5 business days</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-yellow-600 hover:bg-yellow-700">
                        Apply for Grant
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border">
                    <CardHeader>
                      <CardTitle className="text-lg">PrivatBank</CardTitle>
                      <CardDescription>Special rates for energy-efficient appliances and solar installations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Interest Rate:</span>
                          <span className="font-semibold">8%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Max Amount:</span>
                          <span className="font-semibold">200,000 UAH</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Approval Time:</span>
                          <span className="font-semibold">Same day</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4" variant="outline">
                        Get Pre-Approved
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;