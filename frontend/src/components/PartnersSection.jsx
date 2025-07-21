import React from 'react';
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { mockPartners } from '../mock';

const PartnersSection = () => {
  return (
    <section id="partners" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Leading Energy Partners
          </h2>
          <p className="text-lg text-gray-600">
            Working with Ukraine's top energy providers and financial institutions
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {mockPartners.map((partner, index) => (
            <Card key={index} className="p-4 hover:shadow-md transition-shadow duration-200">
              <CardContent className="flex flex-col items-center p-0">
                <div className="w-full h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                  <span className="text-gray-600 font-medium text-sm text-center">
                    {partner.name}
                  </span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {partner.type}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partner Categories */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 font-bold text-xl">⚡</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Energy Providers</h3>
            <p className="text-gray-600 text-sm">
              Direct integration with major Ukrainian electricity providers for seamless bill analysis
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 font-bold text-xl">🏦</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Financial Partners</h3>
            <p className="text-gray-600 text-sm">
              Competitive financing options from trusted banks and government programs
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-yellow-600 font-bold text-xl">☀️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Technology Partners</h3>
            <p className="text-gray-600 text-sm">
              Leading solar and energy storage technology providers for complete solutions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;