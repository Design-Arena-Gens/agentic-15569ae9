'use client';

import { useState, useEffect } from 'react';
import { NewsItem, SOPCategory, SearchConfig, FilterState, NewsletterConfig } from '@/types';
import FileUpload from '@/components/FileUpload';
import CategoryHierarchy from '@/components/CategoryHierarchy';
import FilterPanel from '@/components/FilterPanel';
import NewsCard from '@/components/NewsCard';
import SearchConfigComponent from '@/components/SearchConfig';
import NewsletterConfigComponent from '@/components/NewsletterConfig';
import Dashboard from '@/components/Dashboard';
import { fetchNews, filterNews } from '@/lib/newsService';
import { ParsedXLSXData } from '@/lib/xlsxParser';
import * as XLSX from 'xlsx';
import { Newspaper, BarChart3 } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'news' | 'dashboard'>('news');
  const [searchConfig, setSearchConfig] = useState<SearchConfig>({
    keywords: { primary: [], secondary: [], excluded: [] },
    companies: [],
    timeInterval: { value: 7, unit: 'days' },
    categories: Object.values(SOPCategory),
    minAuthenticScore: 60,
    minMarketImpactScore: 60,
  });

  const [filters, setFilters] = useState<FilterState>({
    keywords: [],
    companies: [],
    categories: [],
    dateRange: { start: null, end: null },
    minAuthenticScore: 0,
    minMarketImpactScore: 0,
    searchMethods: [],
  });

  const [newsletterConfig, setNewsletterConfig] = useState<NewsletterConfig>({
    selectedColumns: ['title', 'description', 'publishedDate', 'category', 'companies'],
    sortBy: 'publishedDate',
    sortOrder: 'desc',
    includeScores: true,
  });

  const [allNews, setAllNews] = useState<NewsItem[]>([]);
  const [filteredNews, setFilteredNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedNewsIds, setSelectedNewsIds] = useState<string[]>([]);
  const [configUploaded, setConfigUploaded] = useState(false);

  useEffect(() => {
    const filtered = filterNews(allNews, filters);
    setFilteredNews(filtered);
  }, [allNews, filters]);

  const handleDataParsed = (data: ParsedXLSXData) => {
    setSearchConfig({
      ...searchConfig,
      keywords: data.keywords,
      companies: data.companies,
      categories: data.categories,
    });
    setConfigUploaded(true);
  };

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const news = await fetchNews(searchConfig);
      setAllNews(news);
    } catch (error) {
      console.error('Error fetching news:', error);
      alert('Error fetching news. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryToggle = (category: SOPCategory) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    setFilters({ ...filters, categories: newCategories });
  };

  const handleNewsSelect = (id: string) => {
    setSelectedNewsIds((prev) =>
      prev.includes(id) ? prev.filter((nid) => nid !== id) : [...prev, id]
    );
  };

  const handleExportNewsletter = () => {
    const newsToExport = selectedNewsIds.length > 0
      ? filteredNews.filter((n) => selectedNewsIds.includes(n.id))
      : filteredNews;

    const sortedNews = [...newsToExport].sort((a, b) => {
      const aVal = a[newsletterConfig.sortBy as keyof NewsItem];
      const bVal = b[newsletterConfig.sortBy as keyof NewsItem];

      if (aVal < bVal) return newsletterConfig.sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return newsletterConfig.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    const exportData = sortedNews.map((item) => {
      const row: any = {};
      newsletterConfig.selectedColumns.forEach((col) => {
        if (col === 'publishedDate') {
          row[col] = new Date(item[col] as Date).toLocaleDateString();
        } else if (col === 'companies') {
          row[col] = (item[col] as string[]).join(', ');
        } else if (col === 'keywords') {
          row[col] = (item.keywords as string[]).join(', ');
        } else {
          row[col] = item[col];
        }
      });
      return row;
    });

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(wb, ws, 'Newsletter');
    XLSX.writeFile(wb, `biosimilar-newsletter-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const getCategoryNewsCounts = () => {
    const counts: Record<SOPCategory, number> = {} as any;
    Object.values(SOPCategory).forEach((cat) => {
      counts[cat] = filteredNews.filter((n) => n.category === cat).length;
    });
    return counts;
  };

  const availableKeywords = Array.from(new Set(allNews.flatMap((n) => n.keywords)));
  const availableCompanies = Array.from(new Set(allNews.flatMap((n) => n.companies)));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Biosimilar News Monitor</h1>
          <p className="text-gray-600 mt-1">
            Comprehensive news monitoring and delivery system for biosimilar intelligence
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <FileUpload onDataParsed={handleDataParsed} />

            {configUploaded && (
              <>
                <SearchConfigComponent
                  config={searchConfig}
                  onConfigChange={setSearchConfig}
                  onSearch={handleSearch}
                  isLoading={isLoading}
                />

                <CategoryHierarchy
                  categories={Object.values(SOPCategory)}
                  selectedCategories={filters.categories}
                  onCategoryToggle={handleCategoryToggle}
                  newsCounts={getCategoryNewsCounts()}
                />
              </>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {allNews.length > 0 && (
              <>
                <div className="flex gap-2 bg-white rounded-lg p-1 shadow-sm">
                  <button
                    onClick={() => setActiveTab('news')}
                    className={`
                      flex-1 py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center gap-2
                      ${activeTab === 'news' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'}
                    `}
                  >
                    <Newspaper className="h-4 w-4" />
                    News Feed
                  </button>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`
                      flex-1 py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center gap-2
                      ${activeTab === 'dashboard' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'}
                    `}
                  >
                    <BarChart3 className="h-4 w-4" />
                    Dashboard
                  </button>
                </div>

                {activeTab === 'news' && (
                  <>
                    <FilterPanel
                      filters={filters}
                      onFilterChange={setFilters}
                      availableKeywords={availableKeywords}
                      availableCompanies={availableCompanies}
                    />

                    <NewsletterConfigComponent
                      config={newsletterConfig}
                      onConfigChange={setNewsletterConfig}
                      onExport={handleExportNewsletter}
                    />

                    <div className="card">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800">
                          News Results ({filteredNews.length})
                        </h2>
                        {selectedNewsIds.length > 0 && (
                          <span className="badge bg-primary-500 text-white">
                            {selectedNewsIds.length} selected
                          </span>
                        )}
                      </div>

                      <div className="space-y-4">
                        {filteredNews.length === 0 ? (
                          <div className="text-center py-12 text-gray-500">
                            No news items match your current filters
                          </div>
                        ) : (
                          filteredNews.map((news) => (
                            <NewsCard
                              key={news.id}
                              news={news}
                              onSelect={handleNewsSelect}
                              isSelected={selectedNewsIds.includes(news.id)}
                            />
                          ))
                        )}
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'dashboard' && <Dashboard news={filteredNews} />}
              </>
            )}

            {allNews.length === 0 && configUploaded && !isLoading && (
              <div className="card text-center py-12">
                <Newspaper className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Ready to Search
                </h3>
                <p className="text-gray-500">
                  Click "Start Search" to begin monitoring biosimilar news
                </p>
              </div>
            )}

            {!configUploaded && (
              <div className="card text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Get Started
                </h3>
                <p className="text-gray-500">
                  Upload your configuration file to begin monitoring news
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2025 Biosimilar News Monitor. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
