import React, { useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { validateAppStoreUrl } from '../lib/urlParser';

interface AnalysisFormProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

export default function AnalysisForm({ onAnalyze, isLoading }: AnalysisFormProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter an App Store URL');
      return;
    }

    if (!validateAppStoreUrl(url)) {
      setError('Please enter a valid App Store or Google Play URL');
      return;
    }

    onAnalyze(url.trim());
  };

  const exampleUrls = [
    {
      platform: 'iOS',
      url: 'https://apps.apple.com/app/id123456789',
      label: 'iOS App Store'
    },
    {
      platform: 'Android',
      url: 'https://play.google.com/store/apps/details?id=com.example.app',
      label: 'Google Play'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ASO Clarity Audit
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Does your app name and screenshots clearly show what your app does?
        </p>
        <p className="text-gray-500">
          Skip the noise. Focus on what converts.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
            App Store URL
          </label>
          <div className="relative">
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://apps.apple.com/app/id123456789"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              disabled={isLoading}
            />
            <Search className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing your app...
            </span>
          ) : (
            'Analyze App'
          )}
        </button>
      </form>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Example URLs:</h3>
        <div className="space-y-2">
          {exampleUrls.map((example) => (
            <button
              key={example.platform}
              onClick={() => setUrl(example.url)}
              className="flex items-center text-sm text-primary-600 hover:text-primary-800 transition-colors"
              disabled={isLoading}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {example.label}: {example.url}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        <p>
          Supports both iOS App Store and Google Play Store URLs.
          We don't store any of your app data.
        </p>
      </div>
    </div>
  );
}