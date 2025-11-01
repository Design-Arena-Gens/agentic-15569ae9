'use client';

import { NewsItem, SOPCategory } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, FileText, CheckCircle, Target } from 'lucide-react';

interface DashboardProps {
  news: NewsItem[];
}

const COLORS = ['#0ea5e9', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#6366f1', '#eab308', '#ec4899'];

export default function Dashboard({ news }: DashboardProps) {
  const totalNews = news.length;
  const avgAuthenticScore = news.length > 0
    ? Math.round(news.reduce((sum, item) => sum + item.authenticScore, 0) / news.length)
    : 0;
  const avgMarketImpact = news.length > 0
    ? Math.round(news.reduce((sum, item) => sum + item.marketImpactScore, 0) / news.length)
    : 0;
  const highImpactNews = news.filter((item) => item.marketImpactScore >= 80).length;

  // Category distribution
  const categoryData = Object.values(SOPCategory).map((category) => ({
    name: category.split(' ')[0],
    value: news.filter((item) => item.category === category).length,
    fullName: category,
  }));

  // Search method distribution
  const methodData = [
    { name: 'Web Scraping', value: news.filter((item) => item.searchMethod === 'web-scraping').length },
    { name: 'Web Search', value: news.filter((item) => item.searchMethod === 'web-search').length },
    { name: 'AI Search', value: news.filter((item) => item.searchMethod === 'ai-search').length },
  ];

  // Score distribution
  const scoreRanges = [
    { range: '0-59', authentic: 0, impact: 0 },
    { range: '60-69', authentic: 0, impact: 0 },
    { range: '70-79', authentic: 0, impact: 0 },
    { range: '80-89', authentic: 0, impact: 0 },
    { range: '90-100', authentic: 0, impact: 0 },
  ];

  news.forEach((item) => {
    const authIdx = Math.min(Math.floor(item.authenticScore / 10), 10) - 6;
    const impactIdx = Math.min(Math.floor(item.marketImpactScore / 10), 10) - 6;
    if (authIdx >= 0 && authIdx < 5) scoreRanges[authIdx].authentic++;
    if (impactIdx >= 0 && impactIdx < 5) scoreRanges[impactIdx].impact++;
  });

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total News Items</p>
              <p className="text-3xl font-bold text-blue-900 mt-1">{totalNews}</p>
            </div>
            <FileText className="h-10 w-10 text-blue-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Avg Authentic Score</p>
              <p className="text-3xl font-bold text-green-900 mt-1">{avgAuthenticScore}</p>
            </div>
            <CheckCircle className="h-10 w-10 text-green-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Avg Market Impact</p>
              <p className="text-3xl font-bold text-purple-900 mt-1">{avgMarketImpact}</p>
            </div>
            <TrendingUp className="h-10 w-10 text-purple-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">High Impact News</p>
              <p className="text-3xl font-bold text-orange-900 mt-1">{highImpactNews}</p>
            </div>
            <Target className="h-10 w-10 text-orange-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Search Method Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={methodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold mb-4 text-gray-800">Score Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={scoreRanges}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="authentic" fill="#10b981" name="Authentic Score" />
            <Bar dataKey="impact" fill="#8b5cf6" name="Market Impact Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
