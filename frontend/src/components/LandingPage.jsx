import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Upload, FileText, Zap, Calculator, TrendingUp, Shield, CheckCircle2, Clock, Construction } from "lucide-react";
import BillUpload from './BillUpload';
import FinancingSection from './FinancingSection';
import PartnersSection from './PartnersSection';
import { mockUserSession } from '../mock';

const LandingPage = () => {
  const [showUpload, setShowUpload] = useState(false);
  const [session] = useState(mockUserSession);

  const handleGetStarted = () => {
    // Track conversion event
    const interaction = {
      type: 'cta_click',
      element: 'hero_cta',
      timestamp: new Date().toISOString(),
      variant: session.variant
    };
    console.log('Conversion tracked:', interaction);
    setShowUpload(true);
  };

  const features = [
    {
      icon: <FileText className="h-8 w-8 text-yellow-600" />,
      title: "OCR-powered bill analysis in seconds",
      description: "Upload your Yasno bill and get instant detailed analysis"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-yellow-600" />,
      title: "AI identifies best tariff plan and cheapest peak/off-peak strategy",
      description: "Smart recommendations based on your usage patterns"
    },
    {
      icon: <Calculator className="h-8 w-8 text-yellow-600" />,
      title: "See exactly how much you'll save with new appliances or solar+BESS",
      description: "Precise calculations with financing options included"
    }
  ];

  const upcomingFeatures = [
    {
      title: "Efficiency & Sustainability Focus",
      description: "Transform your home into a green, cost-efficient powerhouse with eco-friendly upgrades and carbon footprint analysis",
      status: "Coming Soon",
      icon: <Construction className="h-6 w-6 text-orange-500" />
    },
    {
      title: "Ease-of-Use & Financing",
      description: "One-click bill analysis with in-app financing and instant loan pre-approval for solar installations",
      status: "Under Development", 
      icon: <Construction className="h-6 w-6 text-orange-500" />
    }
  ];

  if (showUpload) {
    return <BillUpload />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-yellow-600" />
              <span className="text-2xl font-bold text-gray-900">EnergyAgent</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#how-it-works" className="text-gray-600 hover:text-yellow-600 transition-colors">How It Works</a>
              <a href="#savings" className="text-gray-600 hover:text-yellow-600 transition-colors">Savings Calculator</a>
              <a href="#financing" className="text-gray-600 hover:text-yellow-600 transition-colors">Financing</a>
              <a href="#partners" className="text-gray-600 hover:text-yellow-600 transition-colors">Partners</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 px-4 py-2 bg-yellow-100 text-yellow-800 border-yellow-200">
            ⚡ Now Supporting New Multi-Zone Tariffs
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Cut Your Next Electricity Bill by Up to{' '}
            <span className="text-yellow-600">30%</span>{' '}
            with AI Insights
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Upload your Yasno bill and appliance labels; get instant, personalized savings recommendations and financing offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              onClick={handleGetStarted}
              size="lg" 
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              See My Savings
              <TrendingUp className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-sm text-gray-500">
              Free analysis • No signup required • Results in 60 seconds
            </p>
          </div>

          {/* Hero Image Placeholder */}
          <div className="mt-12 bg-gradient-to-r from-yellow-100 to-blue-100 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-700">Upload Bill</p>
              </div>
              <div className="text-4xl text-gray-400">→</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-700">AI Analysis</p>
              </div>
              <div className="text-4xl text-gray-400">→</div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-700">Save Money</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            How EnergyAgent Saves You Money
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-yellow-500">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    {feature.icon}
                    <Badge variant="outline" className="text-xs">Step {index + 1}</Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Prompt Section */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Ready to Start Saving?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Upload your Yasno bill AND optional appliance labels for deeper insights
          </p>
          <Button 
            onClick={handleGetStarted}
            size="lg" 
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 text-lg font-semibold rounded-lg"
          >
            <Upload className="mr-2 h-5 w-5" />
            Upload Your Bill Now
          </Button>
        </div>
      </section>

      {/* Upcoming Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            More Ways to Save Energy Coming Soon
          </h2>
          <p className="text-center text-gray-600 mb-12">
            We're continuously expanding our platform to help you optimize every aspect of your energy usage
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingFeatures.map((feature, index) => (
              <Card key={index} className="p-6 border-dashed border-2 border-orange-200 bg-orange-50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      {feature.icon}
                      <Badge variant="outline" className="text-orange-700 border-orange-300">
                        {feature.status}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-700">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Insight */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-12 w-12 text-blue-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-4">
            Designed for New Multi-Zone and Time-of-Use Tariffs
          </h2>
          <p className="text-lg text-blue-100">
            Stay ahead of upcoming regulatory changes with our advanced tariff optimization system
          </p>
        </div>
      </section>

      {/* Financing Section */}
      <FinancingSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Trust Indicators */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-gray-600">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-gray-600">GDPR Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-yellow-100 text-yellow-800">EnergyAgent NFT</Badge>
              <span className="text-xs text-gray-500">Early Access Badge</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-6 w-6 text-yellow-400" />
                <span className="text-xl font-bold">EnergyAgent</span>
              </div>
              <p className="text-gray-400 text-sm">
                Ukraine's leading AI-powered energy optimization platform
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>How It Works</li>
                <li>Bill Analysis</li>
                <li>Solar Calculator</li>
                <li>Appliance Optimization</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Telegram</li>
                <li>Facebook</li>
                <li>LinkedIn</li>
                <li>Newsletter</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 EnergyAgent. All rights reserved. Made with ⚡ for Ukraine</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;