import React from 'react';
import { AnalysisResult } from '../types/app';
import AppPreview from './AppPreview';
import ScoreCard from './ScoreCard';
import RecommendationsList from './RecommendationsList';
import { getScoreColor } from '../lib/recommendationEngine';

interface ResultsDisplayProps {
  result: AnalysisResult;
  onAnalyzeNew: () => void;
}

export default function ResultsDisplay({ result, onAnalyzeNew }: ResultsDisplayProps) {
  const nameDetails = [
    result.nameAnalysis.hasActionWords ? '✓ Contains action words' : '✗ Missing action words',
    result.nameAnalysis.includesCategory ? '✓ Includes category hint' : '✗ No category indication',
    result.nameAnalysis.isDescriptive ? '✓ Name is descriptive' : '✗ Name needs more context',
    `${result.nameAnalysis.length} characters ${result.nameAnalysis.length <= 20 ? '(good length)' : '(consider shortening)'}`
  ];

  const screenshotDetails = [
    `${result.screenshotAnalysis.screenshotCount} screenshots ${result.screenshotAnalysis.screenshotCount >= 3 ? '(good coverage)' : '(add more)'}`,
    result.screenshotAnalysis.showsValueProp ? '✓ Shows app value' : '✗ Value proposition unclear',
    result.screenshotAnalysis.hasUserJourney ? '✓ Tells user story' : '✗ Missing user journey',
    result.screenshotAnalysis.firstScreenEffective ? '✓ Strong first impression' : '✗ Weak opening screen'
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header with overall score */}
      <div className="text-center">
        <div className={`text-6xl font-bold mb-4 ${getScoreColor(result.overallScore)}`}>
          {result.overallScore}
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          ASO Clarity Score
        </h1>
        <p className="text-gray-600 mb-6">
          {result.overallScore >= 80 ? 'Excellent clarity - your app listing converts well' :
           result.overallScore >= 60 ? 'Good clarity - room for optimization' :
           result.overallScore >= 40 ? 'Fair clarity - needs significant improvement' :
           'Poor clarity - critical issues to address'}
        </p>
        <button
          onClick={onAnalyzeNew}
          className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors"
        >
          Analyze Another App
        </button>
      </div>

      {/* App Preview */}
      <AppPreview appData={result.appData} />

      {/* Score Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <ScoreCard
          title="Name Clarity"
          score={result.nameScore}
          description={result.nameAnalysis.clarity}
          details={nameDetails}
        />
        <ScoreCard
          title="Screenshot Story"
          score={result.screenshotScore}
          description={result.screenshotAnalysis.story}
          details={screenshotDetails}
        />
      </div>

      {/* Recommendations */}
      <RecommendationsList recommendations={result.recommendations} />

      {/* Footer */}
      <div className="text-center py-8 border-t border-gray-200">
        <p className="text-gray-600 mb-4">
          ASO Clarity focuses on what actually drives conversions: clear app names and effective screenshot stories.
        </p>
        <p className="text-sm text-gray-500">
          Made with the principle that clarity beats complexity in App Store optimization.
        </p>
      </div>
    </div>
  );
}