import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CreditCard, Percent, Clock, CheckCircle2 } from "lucide-react";
import { mockFinancingOptions } from '../mock';

const FinancingSection = () => {
  return (
    <section id="financing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Flexible Financing Options
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't let upfront costs prevent you from saving money. Choose from our range of financing partners.
          </p>
        </div>

        {/* Financing Highlight */}
        <div className="bg-gradient-to-r from-yellow-600 to-blue-600 rounded-2xl p-8 mb-12 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Special Launch Offers</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center justify-center space-x-2">
              <Percent className="h-6 w-6" />
              <span className="text-lg font-semibold">0% interest RISE funding</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <CreditCard className="h-6 w-6" />
              <span className="text-lg font-semibold">8% APR bank loans</span>
            </div>
          </div>
        </div>

        {/* Financing Options */}
        <div className="grid md:grid-cols-3 gap-6">
          {mockFinancingOptions.map((option, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-200">
              {option.interestRate === 0 && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-yellow-600 text-white">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                  <Badge variant="outline">
                    {option.type}
                  </Badge>
                </div>
                <CardTitle className="text-xl">
                  {option.provider}
                </CardTitle>
                <CardDescription>
                  {option.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Interest Rate</p>
                    <p className="font-semibold text-lg">
                      {option.interestRate === 0 ? 'FREE' : `${option.interestRate}%`}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Max Amount</p>
                    <p className="font-semibold">
                      {option.maxAmount.toLocaleString()} UAH
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Term</p>
                    <p className="font-semibold">{option.term}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Approval</p>
                    <p className="font-semibold flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {option.approvalTime}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-3">
                    <strong>Eligibility:</strong> {option.eligibility}
                  </p>
                  <Button 
                    className={`w-full ${option.interestRate === 0 
                      ? 'bg-yellow-600 hover:bg-yellow-700' 
                      : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                    onClick={() => console.log(`Selected: ${option.provider}`)}
                  >
                    {option.interestRate === 0 ? 'Apply for Grant' : 'Get Pre-Approved'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-12 bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-center text-gray-900 mb-8">
            Why Finance Your Energy Upgrades?
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <CheckCircle2 className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Immediate Savings</h4>
              <p className="text-sm text-gray-600">
                Start saving money from day one, even before you finish paying
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Preserve Cash Flow</h4>
              <p className="text-sm text-gray-600">
                Keep your savings intact while upgrading your energy efficiency
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Build Credit</h4>
              <p className="text-sm text-gray-600">
                Improve your credit rating with regular green loan payments
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancingSection;