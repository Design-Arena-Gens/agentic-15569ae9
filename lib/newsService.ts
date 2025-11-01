import { NewsItem, SOPCategory, SearchConfig } from '@/types';

// Simulated news data generator
export async function fetchNews(config: SearchConfig): Promise<NewsItem[]> {
  // In production, this would call actual scraping/search APIs
  // For now, generating mock data based on config

  const mockNews: NewsItem[] = [];
  const sources = [
    'BioPharma Dive',
    'FiercePharma',
    'BioSpace',
    'Reuters Health',
    'FDA News',
    'EMA Updates',
    ...config.companies.map(c => c.name),
  ];

  const titles = [
    'New Biosimilar Approval for Adalimumab in EU Market',
    'FDA Approves First Interchangeable Biosimilar for Humira',
    'Clinical Trial Results Show Promising Efficacy for New Biosimilar',
    'Market Access Challenges for Biosimilars in Emerging Markets',
    'Patent Litigation Update: Biosimilar Entry Delayed',
    'Manufacturing Quality Standards Updated for Biologics',
    'Pharmacovigilance Report Highlights Safety Profile',
    'Competitive Landscape Analysis: Top 10 Biosimilar Manufacturers',
  ];

  const categories = config.categories.length > 0 ? config.categories : Object.values(SOPCategory);

  for (let i = 0; i < 50; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const company = config.companies.length > 0
      ? config.companies[Math.floor(Math.random() * config.companies.length)].name
      : 'Generic Pharma';

    const matchingKeywords = config.keywords.primary.slice(0, Math.floor(Math.random() * 3) + 1);

    const daysAgo = Math.floor(Math.random() * 30);
    const publishedDate = new Date();
    publishedDate.setDate(publishedDate.getDate() - daysAgo);

    const newsItem: NewsItem = {
      id: `news-${i}-${Date.now()}`,
      title: titles[Math.floor(Math.random() * titles.length)] + ` - ${company}`,
      description: `Detailed information about ${matchingKeywords.join(', ')} related to ${category}. This news item contains important updates that may impact market dynamics and strategic decisions.`,
      url: `https://example.com/news/${i}`,
      source: sources[Math.floor(Math.random() * sources.length)],
      publishedDate,
      category,
      keywords: matchingKeywords,
      companies: [company],
      authenticScore: Math.floor(Math.random() * 40) + 60, // 60-100
      marketImpactScore: Math.floor(Math.random() * 40) + 60, // 60-100
      searchMethod: ['web-scraping', 'web-search', 'ai-search'][
        Math.floor(Math.random() * 3)
      ] as 'web-scraping' | 'web-search' | 'ai-search',
    };

    mockNews.push(newsItem);
  }

  return mockNews;
}

export function calculateAuthenticScore(
  newsItem: Partial<NewsItem>,
  sourceReliability: number
): number {
  let score = sourceReliability * 0.4;

  // Add points for having complete information
  if (newsItem.description && newsItem.description.length > 100) score += 20;
  if (newsItem.companies && newsItem.companies.length > 0) score += 15;
  if (newsItem.url) score += 15;
  if (newsItem.publishedDate) score += 10;

  return Math.min(Math.round(score), 100);
}

export function calculateMarketImpactScore(
  newsItem: Partial<NewsItem>,
  categoryWeight: number,
  companyImportance: number
): number {
  let score = 0;

  // Category-based scoring
  score += categoryWeight * 0.3;

  // Company importance
  score += companyImportance * 0.3;

  // Keyword relevance
  if (newsItem.keywords && newsItem.keywords.length > 0) {
    score += Math.min(newsItem.keywords.length * 10, 40);
  }

  return Math.min(Math.round(score), 100);
}

export function filterNews(news: NewsItem[], filters: any): NewsItem[] {
  return news.filter((item) => {
    // Filter by keywords
    if (filters.keywords && filters.keywords.length > 0) {
      const hasKeyword = filters.keywords.some((kw: string) =>
        item.keywords.some((itemKw) => itemKw.toLowerCase().includes(kw.toLowerCase()))
      );
      if (!hasKeyword) return false;
    }

    // Filter by companies
    if (filters.companies && filters.companies.length > 0) {
      const hasCompany = filters.companies.some((comp: string) =>
        item.companies.some((itemComp) => itemComp.toLowerCase().includes(comp.toLowerCase()))
      );
      if (!hasCompany) return false;
    }

    // Filter by categories
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(item.category)) return false;
    }

    // Filter by date range
    if (filters.dateRange) {
      if (filters.dateRange.start && item.publishedDate < filters.dateRange.start) return false;
      if (filters.dateRange.end && item.publishedDate > filters.dateRange.end) return false;
    }

    // Filter by scores
    if (item.authenticScore < filters.minAuthenticScore) return false;
    if (item.marketImpactScore < filters.minMarketImpactScore) return false;

    // Filter by search methods
    if (filters.searchMethods && filters.searchMethods.length > 0) {
      if (!filters.searchMethods.includes(item.searchMethod)) return false;
    }

    return true;
  });
}
