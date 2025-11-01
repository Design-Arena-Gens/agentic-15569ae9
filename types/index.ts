export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedDate: Date;
  category: SOPCategory;
  keywords: string[];
  companies: string[];
  authenticScore: number;
  marketImpactScore: number;
  searchMethod: 'web-scraping' | 'web-search' | 'ai-search';
}

export enum SOPCategory {
  REGULATORY = 'Regulatory Affairs',
  CLINICAL = 'Clinical Development',
  MANUFACTURING = 'Manufacturing & Quality',
  COMMERCIALIZATION = 'Commercialization',
  INTELLECTUAL_PROPERTY = 'Intellectual Property',
  MARKET_ACCESS = 'Market Access',
  PHARMACOVIGILANCE = 'Pharmacovigilance',
  COMPETITIVE_INTELLIGENCE = 'Competitive Intelligence',
}

export interface KeywordConfig {
  primary: string[];
  secondary: string[];
  excluded: string[];
}

export interface CompanyConfig {
  name: string;
  urls: string[];
  priority: 'high' | 'medium' | 'low';
}

export interface SearchConfig {
  keywords: KeywordConfig;
  companies: CompanyConfig[];
  timeInterval: {
    value: number;
    unit: 'hours' | 'days' | 'weeks';
  };
  categories: SOPCategory[];
  minAuthenticScore: number;
  minMarketImpactScore: number;
}

export interface NewsletterConfig {
  selectedColumns: NewsletterColumn[];
  sortBy: keyof NewsItem;
  sortOrder: 'asc' | 'desc';
  groupBy?: 'category' | 'company' | 'source';
  includeScores: boolean;
}

export type NewsletterColumn =
  | 'title'
  | 'description'
  | 'source'
  | 'publishedDate'
  | 'category'
  | 'companies'
  | 'keywords'
  | 'authenticScore'
  | 'marketImpactScore'
  | 'url';

export interface FilterState {
  keywords: string[];
  companies: string[];
  categories: SOPCategory[];
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  minAuthenticScore: number;
  minMarketImpactScore: number;
  searchMethods: ('web-scraping' | 'web-search' | 'ai-search')[];
}
