'use client';

import { SearchConfig } from '@/types';
import { Search, Clock, Play } from 'lucide-react';

interface SearchConfigProps {
  config: SearchConfig;
  onConfigChange: (config: SearchConfig) => void;
  onSearch: () => void;
  isLoading?: boolean;
}

export default function SearchConfigComponent({
  config,
  onConfigChange,
  onSearch,
  isLoading,
}: SearchConfigProps) {
  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        <Search className="h-5 w-5" />
        Search Configuration
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Time Interval for Results
          </label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              min="1"
              value={config.timeInterval.value}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  timeInterval: { ...config.timeInterval, value: parseInt(e.target.value) || 1 },
                })
              }
              className="input-field"
              placeholder="Value"
            />
            <select
              value={config.timeInterval.unit}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  timeInterval: {
                    ...config.timeInterval,
                    unit: e.target.value as 'hours' | 'days' | 'weeks',
                  },
                })
              }
              className="input-field"
            >
              <option value="hours">Hours</option>
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
            </select>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Retrieve news from the last {config.timeInterval.value} {config.timeInterval.unit}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Min Authentic Score
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={config.minAuthenticScore}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  minAuthenticScore: parseInt(e.target.value) || 0,
                })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Min Market Impact Score
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={config.minMarketImpactScore}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  minMarketImpactScore: parseInt(e.target.value) || 0,
                })
              }
              className="input-field"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-700 space-y-1">
            <p>
              <strong>Keywords:</strong> {config.keywords.primary.length} primary,{' '}
              {config.keywords.secondary.length} secondary
            </p>
            <p>
              <strong>Companies:</strong> {config.companies.length} configured
            </p>
            <p>
              <strong>Categories:</strong> {config.categories.length} selected
            </p>
          </div>
        </div>

        <button
          onClick={onSearch}
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Searching...
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Start Search
            </>
          )}
        </button>
      </div>
    </div>
  );
}
