import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { CheckCircle2, TrendingUp, Clock, Zap, Calendar } from "lucide-react";

const SavingsRecommendations = ({ recommendations }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'tariff optimization': return <Zap className="h-5 w-5 text-blue-600" />;
      case 'peak management': return <Clock className="h-5 w-5 text-green-600" />;
      case 'appliance upgrade': return <TrendingUp className="h-5 w-5 text-orange-600" />;
      default: return <CheckCircle2 className="h-5 w-5 text-gray-600" />;
    }
  };

  const totalPossibleSavings = recommendations.reduce((sum, rec) => sum + rec.savings, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-green-600" />
            <span>Your Personalized Savings Plan</span>
          </CardTitle>
          <CardDescription>
            Implement these recommendations to maximize your energy savings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {totalPossibleSavings.toLocaleString()} UAH
              </div>
              <p className="text-sm text-gray-600">Total Monthly Savings Potential</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {recommendations.length}
              </div>
              <p className="text-sm text-gray-600">Actionable Recommendations</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {recommendations.filter(r => r.difficulty === 'Easy').length}
              </div>
              <p className="text-sm text-gray-600">Quick Wins Available</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations List */}
      <div className="space-y-4">
        {recommendations.map((recommendation, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getTypeIcon(recommendation.type)}
                  <div>
                    <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {recommendation.description}
                    </CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    {recommendation.savings.toLocaleString()} UAH
                  </div>
                  <p className="text-sm text-gray-500">per month</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Badge className={getDifficultyColor(recommendation.difficulty)}>
                    {recommendation.difficulty}
                  </Badge>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{recommendation.timeToImplement}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Impact:</span>
                  <Progress 
                    value={(recommendation.savings / totalPossibleSavings) * 100} 
                    className="w-20"
                  />
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Category:</span> {recommendation.type}
                </div>
                <Button 
                  size="sm"
                  className={
                    recommendation.difficulty === 'Easy' 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'bg-blue-600 hover:bg-blue-700'
                  }
                >
                  {recommendation.difficulty === 'Easy' ? 'Start Now' : 'Learn More'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Implementation Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Timeline</CardTitle>
          <CardDescription>
            Recommended order to maximize your savings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">This Week</h4>
                <p className="text-sm text-gray-600">
                  Start with easy wins: {recommendations.filter(r => r.difficulty === 'Easy').map(r => r.title).join(', ')}
                </p>
              </div>
              <Badge className="bg-green-100 text-green-800">
                {recommendations.filter(r => r.difficulty === 'Easy').reduce((sum, r) => sum + r.savings, 0)} UAH/month
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg">
              <div className="w-8 h-8 bg-yellow-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">Next 1-2 Months</h4>
                <p className="text-sm text-gray-600">
                  Plan for medium-term improvements: {recommendations.filter(r => r.difficulty === 'Medium').map(r => r.title).join(', ')}
                </p>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800">
                {recommendations.filter(r => r.difficulty === 'Medium').reduce((sum, r) => sum + r.savings, 0)} UAH/month
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SavingsRecommendations;