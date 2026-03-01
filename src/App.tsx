import React, { useState } from 'react';
import AnalysisForm from './components/AnalysisForm';
import ResultsDisplay from './components/ResultsDisplay';
import { AnalysisResult } from './types/app';
import { scrapeAppData } from './lib/appStoreScraper';
import { analyzeApp } from './lib/analyzer';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      // Step 1: Scrape app data
      const appData = await scrapeAppData(url);

      // Step 2: Analyze the app
      const analysisResult = await analyzeApp(appData);

      setResult(analysisResult);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to analyze the app. Please check the URL and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeNew = () => {
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {!result ? (
          <div>
            <AnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
            {error && (
              <div className="mt-6 max-w-2xl mx-auto">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        Analysis Error
                      </h3>
                      <p className="text-sm text-red-700 mt-1">
                        {error}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <ResultsDisplay result={result} onAnalyzeNew={handleAnalyzeNew} />
        )}
      </div>
    </div>
  );
}

export default App;