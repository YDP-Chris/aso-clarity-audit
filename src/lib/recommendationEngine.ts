import { AnalysisResult, Recommendation } from '../types/app';
import { generateNameRecommendations } from './nameAnalyzer';
import { generateScreenshotRecommendations } from './screenshotAnalyzer';

export function generateRecommendations(analysisResult: AnalysisResult): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Get specific recommendations from analyzers
  const nameRecs = generateNameRecommendations(
    analysisResult.nameAnalysis,
    analysisResult.appData
  );

  const screenshotRecs = generateScreenshotRecommendations(
    analysisResult.screenshotAnalysis
  );

  // Convert name recommendations
  nameRecs.forEach((rec, index) => {
    const type = analysisResult.nameScore < 30 ? 'critical' :
                analysisResult.nameScore < 60 ? 'warning' : 'improvement';

    recommendations.push({
      type,
      title: index === 0 ? 'App Name Clarity' : 'Name Optimization',
      description: rec,
      impact: type === 'critical' ? 'High impact on conversions' :
              type === 'warning' ? 'Medium impact on discoverability' :
              'Small improvement to clarity'
    });
  });

  // Convert screenshot recommendations
  screenshotRecs.forEach((rec, index) => {
    const type = analysisResult.screenshotScore < 30 ? 'critical' :
                analysisResult.screenshotScore < 60 ? 'warning' : 'improvement';

    recommendations.push({
      type,
      title: index === 0 ? 'Screenshot Strategy' : 'Visual Storytelling',
      description: rec,
      impact: type === 'critical' ? 'Critical for conversions' :
              type === 'warning' ? 'Important for user understanding' :
              'Optimization opportunity'
    });
  });

  // Add overall recommendations based on combined scores
  if (analysisResult.overallScore < 40) {
    recommendations.unshift({
      type: 'critical',
      title: 'Overall ASO Priority',
      description: 'Your app listing needs immediate attention. Both name clarity and screenshot story need significant improvement to drive conversions.',
      impact: 'Critical - Low conversion rates expected'
    });
  } else if (analysisResult.overallScore < 70) {
    recommendations.unshift({
      type: 'warning',
      title: 'ASO Optimization Needed',
      description: 'Your app listing has potential but needs refinement. Focus on the highest-impact improvements first.',
      impact: 'Medium - Missing conversion opportunities'
    });
  } else {
    recommendations.unshift({
      type: 'improvement',
      title: 'Fine-tune for Excellence',
      description: 'Your app listing is solid. Small optimizations can push it to excellence and maximize conversions.',
      impact: 'Low - Incremental gains available'
    });
  }

  // Limit to top 6 most important recommendations
  return recommendations.slice(0, 6);
}

export function calculateOverallScore(nameScore: number, screenshotScore: number): number {
  // Name clarity is slightly more important (60%) than screenshots (40%)
  // since users see the name first in search results
  return Math.round(nameScore * 0.6 + screenshotScore * 0.4);
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-emerald-50 border-emerald-200';
  if (score >= 60) return 'bg-yellow-50 border-yellow-200';
  if (score >= 40) return 'bg-orange-50 border-orange-200';
  return 'bg-red-50 border-red-200';
}

export function getScoreDescription(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Very Good';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Needs Work';
  return 'Poor';
}