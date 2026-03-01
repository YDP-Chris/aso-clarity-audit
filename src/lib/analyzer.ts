import { AppData, AnalysisResult } from '../types/app';
import { analyzeAppName } from './nameAnalyzer';
import { analyzeScreenshots } from './screenshotAnalyzer';
import { calculateOverallScore, generateRecommendations } from './recommendationEngine';

export async function analyzeApp(appData: AppData): Promise<AnalysisResult> {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 500));

  // Analyze name
  const nameAnalysis = analyzeAppName(appData);

  // Analyze screenshots
  const screenshotAnalysis = analyzeScreenshots(appData);

  // Calculate overall score
  const overallScore = calculateOverallScore(nameAnalysis.score, screenshotAnalysis.score);

  // Create result object
  const result: AnalysisResult = {
    nameScore: nameAnalysis.score,
    screenshotScore: screenshotAnalysis.score,
    overallScore,
    nameAnalysis: {
      isDescriptive: nameAnalysis.isDescriptive,
      hasActionWords: nameAnalysis.hasActionWords,
      includesCategory: nameAnalysis.includesCategory,
      length: nameAnalysis.length,
      clarity: nameAnalysis.clarity
    },
    screenshotAnalysis: {
      showsValueProp: screenshotAnalysis.showsValueProp,
      hasUserJourney: screenshotAnalysis.hasUserJourney,
      firstScreenEffective: screenshotAnalysis.firstScreenEffective,
      screenshotCount: screenshotAnalysis.screenshotCount,
      story: screenshotAnalysis.story
    },
    recommendations: [],
    appData
  };

  // Generate recommendations
  result.recommendations = generateRecommendations(result);

  return result;
}