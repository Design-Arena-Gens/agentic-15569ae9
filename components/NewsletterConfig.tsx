'use client';

import { useState } from 'react';
import { NewsletterConfig, NewsletterColumn } from '@/types';
import { Mail, Settings, Download } from 'lucide-react';

interface NewsletterConfigProps {
  config: NewsletterConfig;
  onConfigChange: (config: NewsletterConfig) => void;
  onExport: () => void;
}

const availableColumns: { value: NewsletterColumn; label: string }[] = [
  { value: 'title', label: 'Title' },
  { value: 'description', label: 'Description' },
  { value: 'source', label: 'Source' },
  { value: 'publishedDate', label: 'Published Date' },
  { value: 'category', label: 'Category' },
  { value: 'companies', label: 'Companies' },
  { value: 'keywords', label: 'Keywords' },
  { value: 'authenticScore', label: 'Authentic Score' },
  { value: 'marketImpactScore', label: 'Market Impact Score' },
  { value: 'url', label: 'URL' },
];

export default function NewsletterConfigComponent({
  config,
  onConfigChange,
  onExport,
}: NewsletterConfigProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleColumnToggle = (column: NewsletterColumn) => {
    const newColumns = config.selectedColumns.includes(column)
      ? config.selectedColumns.filter((c) => c !== column)
      : [...config.selectedColumns, column];
    onConfigChange({ ...config, selectedColumns: newColumns });
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Mail className="h-5 w-5" />
          Newsletter Configuration
        </h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-500 hover:text-gray-700"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          {/* Column Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Columns to Include
            </label>
            <div className="grid grid-cols-2 gap-3">
              {availableColumns.map((col) => (
                <label
                  key={col.value}
                  className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={config.selectedColumns.includes(col.value)}
                    onChange={() => handleColumnToggle(col.value)}
                    className="rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm">{col.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
              <select
                value={config.sortBy}
                onChange={(e) =>
                  onConfigChange({ ...config, sortBy: e.target.value as any })
                }
                className="input-field text-sm"
              >
                <option value="publishedDate">Published Date</option>
                <option value="authenticScore">Authentic Score</option>
                <option value="marketImpactScore">Market Impact Score</option>
                <option value="category">Category</option>
                <option value="source">Source</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Order</label>
              <select
                value={config.sortOrder}
                onChange={(e) =>
                  onConfigChange({ ...config, sortOrder: e.target.value as 'asc' | 'desc' })
                }
                className="input-field text-sm"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>

          {/* Group By */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Group By</label>
            <select
              value={config.groupBy || ''}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  groupBy: e.target.value as 'category' | 'company' | 'source' | undefined,
                })
              }
              className="input-field text-sm"
            >
              <option value="">None</option>
              <option value="category">Category</option>
              <option value="company">Company</option>
              <option value="source">Source</option>
            </select>
          </div>

          {/* Include Scores */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.includeScores}
                onChange={(e) => onConfigChange({ ...config, includeScores: e.target.checked })}
                className="rounded text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-medium">Include detailed scores in newsletter</span>
            </label>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button onClick={onExport} className="btn-primary w-full flex items-center justify-center gap-2">
          <Download className="h-4 w-4" />
          Export Newsletter
        </button>
      </div>
    </div>
  );
}
