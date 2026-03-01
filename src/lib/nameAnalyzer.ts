import { AppData } from '../types/app';

export interface NameAnalysis {
  isDescriptive: boolean;
  hasActionWords: boolean;
  includesCategory: boolean;
  length: number;
  clarity: string;
  score: number;
}

const ACTION_WORDS = [
  'track', 'manage', 'create', 'build', 'monitor', 'organize', 'plan',
  'schedule', 'record', 'analyze', 'share', 'connect', 'learn', 'play',
  'workout', 'run', 'walk', 'cook', 'read', 'write', 'edit', 'design',
  'budget', 'save', 'invest', 'shop', 'order', 'deliver', 'chat', 'message'
];

const CATEGORY_WORDS = [
  'fitness', 'health', 'finance', 'budget', 'task', 'todo', 'calendar',
  'notes', 'music', 'photo', 'video', 'game', 'news', 'weather',
  'travel', 'food', 'recipe', 'shopping', 'social', 'dating', 'education',
  'productivity', 'utility', 'tool', 'app', 'player', 'editor', 'tracker',
  'manager', 'planner', 'organizer', 'calculator', 'timer', 'alarm'
];

const GENERIC_NAMES = [
  'app', 'pro', 'plus', 'premium', 'lite', 'free', 'simple', 'easy',
  'quick', 'fast', 'smart', 'super', 'mega', 'ultra', 'max', 'best'
];

export function analyzeAppName(appData: AppData): NameAnalysis {
  const name = appData.name.toLowerCase();
  const words = name.split(/[\s\-_\.]+/);

  // Check if name is descriptive
  const hasActionWords = ACTION_WORDS.some(word => name.includes(word));
  const includesCategory = CATEGORY_WORDS.some(word => name.includes(word));
  const hasGenericWords = GENERIC_NAMES.some(word => name.includes(word));

  // Analyze description relevance
  const descriptionWords = appData.description.toLowerCase().split(/\s+/).slice(0, 20);
  const nameInDescription = words.some(word =>
    word.length > 3 && descriptionWords.some(descWord => descWord.includes(word))
  );

  const isDescriptive = hasActionWords || includesCategory || nameInDescription;

  // Calculate clarity rating
  let clarityScore = 0;
  let clarity = '';

  if (hasActionWords) clarityScore += 30;
  if (includesCategory) clarityScore += 25;
  if (nameInDescription) clarityScore += 20;
  if (appData.name.length <= 20) clarityScore += 15;
  if (!hasGenericWords) clarityScore += 10;

  // Determine clarity level
  if (clarityScore >= 70) {
    clarity = 'Excellent - Name clearly explains what the app does';
  } else if (clarityScore >= 50) {
    clarity = 'Good - Users can understand the app purpose';
  } else if (clarityScore >= 30) {
    clarity = 'Fair - Some indication of app function';
  } else {
    clarity = 'Poor - Name doesn\'t explain what the app does';
  }

  return {
    isDescriptive,
    hasActionWords,
    includesCategory,
    length: appData.name.length,
    clarity,
    score: Math.min(clarityScore, 100)
  };
}

export function generateNameRecommendations(nameAnalysis: NameAnalysis, appData: AppData): string[] {
  const recommendations: string[] = [];

  if (!nameAnalysis.hasActionWords && !nameAnalysis.includesCategory) {
    recommendations.push(
      `Add a descriptive word to your app name. Instead of "${appData.name}", consider "${appData.name} - [what it does]" to immediately tell users the app's purpose.`
    );
  }

  if (nameAnalysis.length > 30) {
    recommendations.push(
      'Shorten your app name to under 30 characters for better visibility in search results and easier memorability.'
    );
  }

  if (!nameAnalysis.hasActionWords) {
    recommendations.push(
      'Include an action word (track, manage, create, etc.) in your app name to clearly communicate functionality.'
    );
  }

  if (nameAnalysis.score < 40) {
    recommendations.push(
      'Consider a complete name redesign. The current name requires users to read the description to understand what your app does, which reduces conversion rates.'
    );
  }

  return recommendations;
}