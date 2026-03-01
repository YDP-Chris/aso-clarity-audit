import { AppData } from '../types/app';

export interface ScreenshotAnalysis {
  showsValueProp: boolean;
  hasUserJourney: boolean;
  firstScreenEffective: boolean;
  screenshotCount: number;
  story: string;
  score: number;
}

export function analyzeScreenshots(appData: AppData): ScreenshotAnalysis {
  const screenshots = appData.screenshots;
  const count = screenshots.length;

  // Analyze screenshot effectiveness based on count and variety
  let score = 0;
  let story = '';

  // Base score for having screenshots
  if (count === 0) {
    score = 0;
    story = 'No screenshots available - critical for conversions';
  } else if (count < 3) {
    score = 30;
    story = 'Too few screenshots - users need to see app value';
  } else if (count >= 3 && count <= 5) {
    score = 70;
    story = 'Good screenshot count - tells a complete story';
  } else {
    score = 50;
    story = 'Many screenshots - ensure they all add unique value';
  }

  // Analyze if first screenshot is effective
  // Since we can't analyze actual image content, we'll use heuristics
  const firstScreenEffective = count > 0;

  // Check for user journey (multiple different screens)
  const hasUserJourney = count >= 3;

  // Estimate if screenshots show value prop
  const showsValueProp = count >= 2;

  // Adjust score based on analysis
  if (firstScreenEffective) score += 15;
  if (hasUserJourney) score += 10;
  if (showsValueProp) score += 5;

  // Generate story based on analysis
  if (count >= 4) {
    story = 'Screenshots tell a complete user journey from onboarding to key features';
  } else if (count === 3) {
    story = 'Decent screenshot coverage showing main app functionality';
  } else if (count === 2) {
    story = 'Minimal screenshots - consider adding more to show full value';
  } else if (count === 1) {
    story = 'Only one screenshot - users need to see more of the app';
  }

  return {
    showsValueProp,
    hasUserJourney,
    firstScreenEffective,
    screenshotCount: count,
    story,
    score: Math.min(score, 100)
  };
}

export function generateScreenshotRecommendations(screenshotAnalysis: ScreenshotAnalysis): string[] {
  const recommendations: string[] = [];

  if (screenshotAnalysis.screenshotCount === 0) {
    recommendations.push(
      'Add screenshots immediately - they\'re critical for App Store conversions. Users decide within 3 seconds based on visual previews.'
    );
  }

  if (screenshotAnalysis.screenshotCount < 3) {
    recommendations.push(
      'Add more screenshots to show the complete user journey. Ideal range is 3-5 screenshots that tell a story from first use to core value.'
    );
  }

  if (screenshotAnalysis.screenshotCount > 6) {
    recommendations.push(
      'Consider reducing to 4-5 high-impact screenshots. Each screenshot should show unique value - remove duplicates or minor variations.'
    );
  }

  if (!screenshotAnalysis.hasUserJourney) {
    recommendations.push(
      'Create a screenshot sequence that shows user progression: 1) First screen users see, 2) Main functionality, 3) Key benefit delivered, 4) Advanced features.'
    );
  }

  if (!screenshotAnalysis.showsValueProp) {
    recommendations.push(
      'Ensure your first 2 screenshots immediately show what problem your app solves. Avoid showing empty states or onboarding screens first.'
    );
  }

  if (screenshotAnalysis.score < 50) {
    recommendations.push(
      'Screenshot strategy needs improvement. Focus on showing real user scenarios with actual content rather than generic interface elements.'
    );
  }

  // Always include best practice
  recommendations.push(
    'Best practice: First screenshot should show your app solving a real problem with actual content, not empty states or tutorials.'
  );

  return recommendations;
}