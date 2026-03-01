import React from 'react';
import { AlertTriangle, AlertCircle, Lightbulb } from 'lucide-react';
import { Recommendation } from '../types/app';

interface RecommendationsListProps {
  recommendations: Recommendation[];
}

export default function RecommendationsList({ recommendations }: RecommendationsListProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'improvement':
        return <Lightbulb className="h-5 w-5 text-blue-500" />;
      default:
        return <Lightbulb className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'improvement':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTextColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'text-red-800';
      case 'warning':
        return 'text-yellow-800';
      case 'improvement':
        return 'text-blue-800';
      default:
        return 'text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Recommendations
      </h2>

      {recommendations.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Lightbulb className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No specific recommendations available.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${getBgColor(recommendation.type)}`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getIcon(recommendation.type)}
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold mb-2 ${getTextColor(recommendation.type)}`}>
                    {recommendation.title}
                  </h3>
                  <p className="text-gray-700 mb-2 leading-relaxed">
                    {recommendation.description}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">
                    Impact: {recommendation.impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Pro Tip
        </h3>
        <p className="text-sm text-gray-600">
          Focus on critical and warning items first - they have the highest impact on conversion rates.
          Test one change at a time to measure the effect on your download rates.
        </p>
      </div>
    </div>
  );
}