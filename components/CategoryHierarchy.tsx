'use client';

import { SOPCategory } from '@/types';
import { ChevronRight, Folder } from 'lucide-react';

interface CategoryHierarchyProps {
  categories: SOPCategory[];
  selectedCategories: SOPCategory[];
  onCategoryToggle: (category: SOPCategory) => void;
  newsCounts: Record<SOPCategory, number>;
}

const categoryDescriptions: Record<SOPCategory, string> = {
  [SOPCategory.REGULATORY]: 'Regulatory submissions, approvals, and compliance updates',
  [SOPCategory.CLINICAL]: 'Clinical trial data, study results, and research findings',
  [SOPCategory.MANUFACTURING]: 'Production, quality control, and facility updates',
  [SOPCategory.COMMERCIALIZATION]: 'Launch strategies, pricing, and market positioning',
  [SOPCategory.INTELLECTUAL_PROPERTY]: 'Patents, licensing, and IP litigation',
  [SOPCategory.MARKET_ACCESS]: 'Reimbursement, formulary inclusion, and payer strategies',
  [SOPCategory.PHARMACOVIGILANCE]: 'Safety monitoring, adverse events, and risk management',
  [SOPCategory.COMPETITIVE_INTELLIGENCE]: 'Market analysis, competitor moves, and trends',
};

const categoryColors: Record<SOPCategory, string> = {
  [SOPCategory.REGULATORY]: 'bg-blue-100 text-blue-800 border-blue-300',
  [SOPCategory.CLINICAL]: 'bg-green-100 text-green-800 border-green-300',
  [SOPCategory.MANUFACTURING]: 'bg-purple-100 text-purple-800 border-purple-300',
  [SOPCategory.COMMERCIALIZATION]: 'bg-orange-100 text-orange-800 border-orange-300',
  [SOPCategory.INTELLECTUAL_PROPERTY]: 'bg-red-100 text-red-800 border-red-300',
  [SOPCategory.MARKET_ACCESS]: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  [SOPCategory.PHARMACOVIGILANCE]: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  [SOPCategory.COMPETITIVE_INTELLIGENCE]: 'bg-pink-100 text-pink-800 border-pink-300',
};

export default function CategoryHierarchy({
  categories,
  selectedCategories,
  onCategoryToggle,
  newsCounts,
}: CategoryHierarchyProps) {
  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        <Folder className="h-5 w-5" />
        SOP Categories
      </h2>
      <div className="space-y-2">
        {categories.map((category) => {
          const isSelected = selectedCategories.includes(category);
          const count = newsCounts[category] || 0;

          return (
            <div
              key={category}
              onClick={() => onCategoryToggle(category)}
              className={`
                p-4 rounded-lg border-2 cursor-pointer transition-all
                ${isSelected ? categoryColors[category] : 'bg-white border-gray-200 hover:border-gray-300'}
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <ChevronRight
                    className={`h-5 w-5 mt-0.5 transition-transform ${
                      isSelected ? 'rotate-90' : ''
                    }`}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-sm mb-1">{category}</div>
                    <p className="text-xs opacity-80">{categoryDescriptions[category]}</p>
                  </div>
                </div>
                <div
                  className={`
                    badge ml-2
                    ${isSelected ? 'bg-white bg-opacity-50' : 'bg-gray-100 text-gray-700'}
                  `}
                >
                  {count}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
