import React from 'react';
import { getScoreColor, getScoreBgColor, getScoreDescription } from '../lib/recommendationEngine';

interface ScoreCardProps {
  title: string;
  score: number;
  description: string;
  details: string[];
}

export default function ScoreCard({ title, score, description, details }: ScoreCardProps) {
  return (
    <div className={`p-6 rounded-lg border ${getScoreBgColor(score)}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="text-right">
          <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
            {score}
          </div>
          <div className="text-sm text-gray-500">/ 100</div>
        </div>
      </div>

      <div className={`text-sm font-medium mb-3 ${getScoreColor(score)}`}>
        {getScoreDescription(score)}
      </div>

      <p className="text-gray-600 mb-4">{description}</p>

      <div className="space-y-2">
        {details.map((detail, index) => (
          <div key={index} className="flex items-start text-sm text-gray-600">
            <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}