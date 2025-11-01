'use client';

import { NewsItem } from '@/types';
import { ExternalLink, Calendar, Building2, Tag, CheckCircle, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

interface NewsCardProps {
  news: NewsItem;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

const categoryColors: Record<string, string> = {
  'Regulatory Affairs': 'bg-blue-100 text-blue-800',
  'Clinical Development': 'bg-green-100 text-green-800',
  'Manufacturing & Quality': 'bg-purple-100 text-purple-800',
  'Commercialization': 'bg-orange-100 text-orange-800',
  'Intellectual Property': 'bg-red-100 text-red-800',
  'Market Access': 'bg-indigo-100 text-indigo-800',
  'Pharmacovigilance': 'bg-yellow-100 text-yellow-800',
  'Competitive Intelligence': 'bg-pink-100 text-pink-800',
};

const methodColors = {
  'web-scraping': 'bg-cyan-100 text-cyan-800',
  'web-search': 'bg-emerald-100 text-emerald-800',
  'ai-search': 'bg-violet-100 text-violet-800',
};

export default function NewsCard({ news, onSelect, isSelected }: NewsCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div
      className={`
        card hover:shadow-lg transition-shadow cursor-pointer
        ${isSelected ? 'ring-2 ring-primary-500' : ''}
      `}
      onClick={() => onSelect?.(news.id)}
    >
      <div className="flex justify-between items-start gap-4 mb-3">
        <h3 className="text-lg font-bold text-gray-900 flex-1">{news.title}</h3>
        <span className={`badge ${categoryColors[news.category]}`}>
          {news.category}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{news.description}</p>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {news.keywords.map((keyword, idx) => (
            <span key={idx} className="badge bg-gray-100 text-gray-700 flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {keyword}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {format(new Date(news.publishedDate), 'MMM dd, yyyy')}
          </div>
          <div className="flex items-center gap-1">
            <Building2 className="h-4 w-4" />
            {news.companies.join(', ')}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              <span className="text-gray-600">Authentic:</span>
              <span className={`font-semibold ${getScoreColor(news.authenticScore)}`}>
                {news.authenticScore}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-gray-600">Impact:</span>
              <span className={`font-semibold ${getScoreColor(news.marketImpactScore)}`}>
                {news.marketImpactScore}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`badge text-xs ${methodColors[news.searchMethod]}`}>
              {news.searchMethod}
            </span>
            <a
              href={news.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t border-gray-100">
          Source: {news.source}
        </div>
      </div>
    </div>
  );
}
