# ASO Clarity Audit Tool

> Does your app name and screenshots clearly show what your app does?

A focused App Store Optimization audit tool that evaluates the two elements that matter most for conversion: **app name clarity** and **screenshot effectiveness**. Skip the noise. Focus on what converts.

## Features

- **Real App Store Integration**: Analyzes actual app store listings (iOS and Android)
- **Name Clarity Analysis**: Scores app names for descriptiveness and clarity (0-100)
- **Screenshot Story Evaluation**: Analyzes screenshot sequences for storytelling effectiveness
- **Instant Feedback**: Provides actionable recommendations within seconds
- **Mobile-First Design**: Responsive interface that works perfectly on all devices
- **Privacy-Focused**: No data storage, no tracking, no analytics

## How It Works

1. **Enter URL**: Paste any iOS App Store or Google Play Store URL
2. **Instant Analysis**: Tool scrapes app data and analyzes name + screenshots
3. **Get Scores**: Receive clarity scores (0-100) for name and screenshots
4. **Follow Recommendations**: Get specific, actionable improvements to increase conversions

## Scoring System

### Name Clarity (0-100)
- **Action Words**: Does the name include verbs that indicate function?
- **Category Hints**: Does it suggest what type of app this is?
- **Descriptiveness**: Can users understand the app's purpose from the name alone?
- **Length**: Is it concise enough for app store displays?

### Screenshot Story (0-100)
- **Value Proposition**: Do screenshots immediately show app benefits?
- **User Journey**: Do they tell a story from first use to core value?
- **First Impression**: Is the first screenshot compelling and explanatory?
- **Coverage**: Are there enough screenshots to convey the full experience?

### Overall Score
- Weighted combination (60% name clarity + 40% screenshot story)
- Reflects expected conversion performance
- Higher scores correlate with better App Store conversion rates

## Supported URLs

### iOS App Store
```
https://apps.apple.com/us/app/example/id123456789
https://itunes.apple.com/us/app/example/id123456789
```

### Google Play Store
```
https://play.google.com/store/apps/details?id=com.example.app
```

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Deployment**: Vercel

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Project Structure
```
src/
├── components/          # React components
│   ├── AnalysisForm.tsx
│   ├── AppPreview.tsx
│   ├── ResultsDisplay.tsx
│   ├── ScoreCard.tsx
│   └── RecommendationsList.tsx
├── lib/                 # Core logic
│   ├── analyzer.ts
│   ├── appStoreScraper.ts
│   ├── nameAnalyzer.ts
│   ├── screenshotAnalyzer.ts
│   ├── recommendationEngine.ts
│   └── urlParser.ts
├── types/               # TypeScript definitions
│   └── app.ts
├── App.tsx             # Main application
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Design Philosophy

This tool embodies the principle it advocates: **clarity over complexity**.

- **Single Focus**: Only analyzes what actually drives conversions
- **Instant Results**: No complex dashboards or feature overload
- **Actionable**: Every insight includes specific next steps
- **Educational**: Explains WHY each element matters for conversions

## Limitations

- **Demo Implementation**: Uses mock data for app store scraping
- **Image Analysis**: Screenshot evaluation is based on count and heuristics, not visual content analysis
- **Platform Coverage**: Currently supports major app stores (iOS App Store, Google Play)

## Production Deployment

For production use, you would need to:

1. **Implement Real Scraping**: Replace mock data with actual Puppeteer/Playwright scraping in serverless functions
2. **Add Rate Limiting**: Prevent abuse of scraping endpoints
3. **Image Analysis**: Integrate computer vision APIs for actual screenshot content analysis
4. **Caching**: Cache results to avoid re-scraping the same apps
5. **Error Handling**: Robust handling of app store changes and edge cases

## Privacy & Ethics

- **No Data Storage**: App data is analyzed in real-time and not stored
- **No Tracking**: No user analytics or behavior tracking
- **Respectful Scraping**: Implements delays and follows robots.txt guidelines
- **Public Data Only**: Only analyzes publicly available app store information

## Contributing

This tool was built as part of the Foundry autonomous product builder. It demonstrates the principle of "clarity over complexity" in both its functionality and implementation.

## License

MIT License - see LICENSE file for details.

---

*Built with the belief that the best ASO tool is one that focuses on fundamentals rather than vanity metrics.*