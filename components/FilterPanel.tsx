'use client';

import { useState } from 'react';
import { FilterState, SOPCategory } from '@/types';
import { Filter, X, Calendar, TrendingUp, CheckCircle } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableKeywords: string[];
  availableCompanies: string[];
}

export default function FilterPanel({
  filters,
  onFilterChange,
  availableKeywords,
  availableCompanies,
}: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleKeywordToggle = (keyword: string) => {
    const newKeywords = filters.keywords.includes(keyword)
      ? filters.keywords.filter((k) => k !== keyword)
      : [...filters.keywords, keyword];
    onFilterChange({ ...filters, keywords: newKeywords });
  };

  const handleCompanyToggle = (company: string) => {
    const newCompanies = filters.companies.includes(company)
      ? filters.companies.filter((c) => c !== company)
      : [...filters.companies, company];
    onFilterChange({ ...filters, companies: newCompanies });
  };

  const handleCategoryToggle = (category: SOPCategory) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleMethodToggle = (method: 'web-scraping' | 'web-search' | 'ai-search') => {
    const newMethods = filters.searchMethods.includes(method)
      ? filters.searchMethods.filter((m) => m !== method)
      : [...filters.searchMethods, method];
    onFilterChange({ ...filters, searchMethods: newMethods });
  };

  const clearAllFilters = () => {
    onFilterChange({
      keywords: [],
      companies: [],
      categories: [],
      dateRange: { start: null, end: null },
      minAuthenticScore: 0,
      minMarketImpactScore: 0,
      searchMethods: [],
    });
  };

  const activeFilterCount =
    filters.keywords.length +
    filters.companies.length +
    filters.categories.length +
    filters.searchMethods.length +
    (filters.minAuthenticScore > 0 ? 1 : 0) +
    (filters.minMarketImpactScore > 0 ? 1 : 0);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Advanced Filters
          {activeFilterCount > 0 && (
            <span className="badge bg-primary-500 text-white">{activeFilterCount}</span>
          )}
        </h2>
        <div className="flex gap-2">
          {activeFilterCount > 0 && (
            <button onClick={clearAllFilters} className="text-sm text-red-600 hover:text-red-700">
              Clear All
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-500 hover:text-gray-700"
          >
            {isExpanded ? '−' : '+'}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          {/* Keywords */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Keywords</label>
            <div className="flex flex-wrap gap-2">
              {availableKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => handleKeywordToggle(keyword)}
                  className={`
                    px-3 py-1 rounded-full text-sm font-medium transition-colors
                    ${
                      filters.keywords.includes(keyword)
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }
                  `}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>

          {/* Companies */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Companies</label>
            <div className="flex flex-wrap gap-2">
              {availableCompanies.map((company) => (
                <button
                  key={company}
                  onClick={() => handleCompanyToggle(company)}
                  className={`
                    px-3 py-1 rounded-full text-sm font-medium transition-colors
                    ${
                      filters.companies.includes(company)
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }
                  `}
                >
                  {company}
                </button>
              ))}
            </div>
          </div>

          {/* Search Methods */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Search Methods</label>
            <div className="flex flex-wrap gap-2">
              {['web-scraping', 'web-search', 'ai-search'].map((method) => (
                <button
                  key={method}
                  onClick={() => handleMethodToggle(method as any)}
                  className={`
                    px-3 py-1 rounded-full text-sm font-medium transition-colors
                    ${
                      filters.searchMethods.includes(method as any)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }
                  `}
                >
                  {method.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date Range
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Start Date</label>
                <input
                  type="date"
                  value={filters.dateRange.start?.toISOString().split('T')[0] || ''}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      dateRange: {
                        ...filters.dateRange,
                        start: e.target.value ? new Date(e.target.value) : null,
                      },
                    })
                  }
                  className="input-field text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">End Date</label>
                <input
                  type="date"
                  value={filters.dateRange.end?.toISOString().split('T')[0] || ''}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      dateRange: {
                        ...filters.dateRange,
                        end: e.target.value ? new Date(e.target.value) : null,
                      },
                    })
                  }
                  className="input-field text-sm"
                />
              </div>
            </div>
          </div>

          {/* Score Filters */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Min Authentic Score: {filters.minAuthenticScore}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={filters.minAuthenticScore}
                onChange={(e) =>
                  onFilterChange({ ...filters, minAuthenticScore: parseInt(e.target.value) })
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Min Market Impact Score: {filters.minMarketImpactScore}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={filters.minMarketImpactScore}
                onChange={(e) =>
                  onFilterChange({ ...filters, minMarketImpactScore: parseInt(e.target.value) })
                }
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
