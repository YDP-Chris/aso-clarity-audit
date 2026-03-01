export interface AppData {
  name: string;
  description: string;
  screenshots: string[];
  icon: string;
  developer: string;
  rating: number;
  reviewCount: number;
  price: string;
  category: string;
  platform: 'ios' | 'android';
  url: string;
}

export interface AnalysisResult {
  nameScore: number;
  screenshotScore: number;
  overallScore: number;
  nameAnalysis: {
    isDescriptive: boolean;
    hasActionWords: boolean;
    includesCategory: boolean;
    length: number;
    clarity: string;
  };
  screenshotAnalysis: {
    showsValueProp: boolean;
    hasUserJourney: boolean;
    firstScreenEffective: boolean;
    screenshotCount: number;
    story: string;
  };
  recommendations: Recommendation[];
  appData: AppData;
}

export interface Recommendation {
  type: 'critical' | 'warning' | 'improvement';
  title: string;
  description: string;
  impact: string;
}

export interface AppStoreUrl {
  url: string;
  platform: 'ios' | 'android';
  appId: string;
  isValid: boolean;
}