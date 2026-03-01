import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { AppData } from '../types/app';

interface AppPreviewProps {
  appData: AppData;
}

export default function AppPreview({ appData }: AppPreviewProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start space-x-4 mb-6">
        <img
          src={appData.icon}
          alt={`${appData.name} icon`}
          className="w-16 h-16 rounded-xl border border-gray-200"
        />
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">
            {appData.name}
          </h2>
          <p className="text-gray-600 mb-2">{appData.developer}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
              <span>{appData.rating}</span>
            </div>
            <span>•</span>
            <span>{appData.reviewCount.toLocaleString()} reviews</span>
            <span>•</span>
            <span className="text-gray-700 font-medium">{appData.price}</span>
          </div>
        </div>
        <a
          href={appData.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-800 transition-colors"
          aria-label="View in App Store"
        >
          <ExternalLink className="h-5 w-5" />
        </a>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {appData.description}
        </p>
      </div>

      {appData.screenshots.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Screenshots ({appData.screenshots.length})
          </h3>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {appData.screenshots.map((screenshot, index) => (
              <img
                key={index}
                src={screenshot}
                alt={`Screenshot ${index + 1}`}
                className="w-20 h-36 object-cover rounded border border-gray-200 flex-shrink-0"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}