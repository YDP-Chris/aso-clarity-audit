import { AppData } from '../types/app';
import { parseAppStoreUrl } from './urlParser';

// Since we can't use Puppeteer in the browser, we'll use a mock implementation
// that demonstrates the expected behavior with realistic data
export async function scrapeAppData(url: string): Promise<AppData> {
  const parsed = parseAppStoreUrl(url);

  if (!parsed.isValid) {
    throw new Error('Invalid app store URL');
  }

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  // For demo purposes, return different mock data based on app ID patterns
  // In production, this would call a serverless function that uses Puppeteer
  return getMockAppData(parsed.appId, parsed.platform);
}

function getMockAppData(appId: string, platform: 'ios' | 'android'): AppData {
  // Generate different examples based on app ID to simulate variety
  const examples = [
    {
      name: "TaskMaster Pro",
      description: "Get things done with the most intuitive task management app. Organize your projects, set deadlines, and collaborate with your team.",
      screenshots: [
        "https://via.placeholder.com/300x650/3b82f6/ffffff?text=Task+List",
        "https://via.placeholder.com/300x650/10b981/ffffff?text=Add+Task",
        "https://via.placeholder.com/300x650/f59e0b/ffffff?text=Calendar",
        "https://via.placeholder.com/300x650/8b5cf6/ffffff?text=Team+Chat"
      ],
      icon: "https://via.placeholder.com/100x100/3b82f6/ffffff?text=TM",
      developer: "ProductivityCo",
      rating: 4.2,
      reviewCount: 1247,
      price: "Free",
      category: "Productivity"
    },
    {
      name: "FitTracker",
      description: "Track your workouts, monitor your progress, and achieve your fitness goals with personalized training plans.",
      screenshots: [
        "https://via.placeholder.com/300x650/ef4444/ffffff?text=Workout+Timer",
        "https://via.placeholder.com/300x650/10b981/ffffff?text=Progress+Chart",
        "https://via.placeholder.com/300x650/3b82f6/ffffff?text=Exercise+List",
        "https://via.placeholder.com/300x650/f59e0b/ffffff?text=Social+Feed"
      ],
      icon: "https://via.placeholder.com/100x100/ef4444/ffffff?text=FT",
      developer: "HealthTech Inc",
      rating: 4.7,
      reviewCount: 3421,
      price: "$4.99",
      category: "Health & Fitness"
    },
    {
      name: "Budget",
      description: "Simple budgeting made easy. Track expenses, set savings goals, and take control of your finances.",
      screenshots: [
        "https://via.placeholder.com/300x650/10b981/ffffff?text=Dashboard",
        "https://via.placeholder.com/300x650/f59e0b/ffffff?text=Add+Expense",
        "https://via.placeholder.com/300x650/3b82f6/ffffff?text=Categories",
        "https://via.placeholder.com/300x650/8b5cf6/ffffff?text=Reports"
      ],
      icon: "https://via.placeholder.com/100x100/10b981/ffffff?text=💰",
      developer: "FinanceApp LLC",
      rating: 3.9,
      reviewCount: 892,
      price: "Free",
      category: "Finance"
    }
  ];

  // Use app ID hash to consistently return same example for same URL
  const hash = appId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const example = examples[hash % examples.length];

  return {
    ...example,
    platform,
    url: `https://${platform === 'ios' ? 'apps.apple.com' : 'play.google.com'}/app/${appId}`
  };
}

// In production, this would be implemented as a serverless function
export async function searchAppByName(appName: string, platform: 'ios' | 'android' = 'ios'): Promise<AppData[]> {
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock search results
  const allApps = [
    {
      name: "Instagram",
      description: "Share photos and videos with friends and followers",
      screenshots: [
        "https://via.placeholder.com/300x650/E4405F/ffffff?text=Feed",
        "https://via.placeholder.com/300x650/833AB4/ffffff?text=Stories",
        "https://via.placeholder.com/300x650/405DE6/ffffff?text=Camera",
        "https://via.placeholder.com/300x650/F56040/ffffff?text=Profile"
      ],
      icon: "https://via.placeholder.com/100x100/E4405F/ffffff?text=IG",
      developer: "Meta",
      rating: 4.5,
      reviewCount: 15000000,
      price: "Free",
      category: "Social",
      platform,
      url: `https://${platform === 'ios' ? 'apps.apple.com' : 'play.google.com'}/app/instagram`
    }
  ];

  return allApps.filter(app =>
    app.name.toLowerCase().includes(appName.toLowerCase())
  );
}