import * as XLSX from 'xlsx';
import { KeywordConfig, CompanyConfig, SOPCategory } from '@/types';

export interface ParsedXLSXData {
  keywords: KeywordConfig;
  companies: CompanyConfig[];
  categories: SOPCategory[];
}

export function parseXLSXFile(file: File): Promise<ParsedXLSXData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        // Parse Keywords Sheet
        const keywordsSheet = workbook.Sheets['Keywords'];
        const keywordsData = XLSX.utils.sheet_to_json<any>(keywordsSheet, { header: 1 });

        const keywords: KeywordConfig = {
          primary: [],
          secondary: [],
          excluded: [],
        };

        keywordsData.forEach((row: any[], index) => {
          if (index === 0) return; // Skip header
          if (row[0]) keywords.primary.push(row[0].toString().trim());
          if (row[1]) keywords.secondary.push(row[1].toString().trim());
          if (row[2]) keywords.excluded.push(row[2].toString().trim());
        });

        // Parse Companies Sheet
        const companiesSheet = workbook.Sheets['Companies'];
        const companiesData = XLSX.utils.sheet_to_json<any>(companiesSheet, { header: 1 });

        const companies: CompanyConfig[] = [];
        companiesData.forEach((row: any[], index) => {
          if (index === 0) return; // Skip header
          if (row[0]) {
            companies.push({
              name: row[0].toString().trim(),
              urls: row[1] ? row[1].toString().split(',').map((u: string) => u.trim()) : [],
              priority: (row[2]?.toString().toLowerCase() || 'medium') as 'high' | 'medium' | 'low',
            });
          }
        });

        // Parse Categories Sheet (optional)
        let categories: SOPCategory[] = Object.values(SOPCategory);
        if (workbook.Sheets['Categories']) {
          const categoriesSheet = workbook.Sheets['Categories'];
          const categoriesData = XLSX.utils.sheet_to_json<any>(categoriesSheet, { header: 1 });
          const parsedCategories: SOPCategory[] = [];

          categoriesData.forEach((row: any[], index) => {
            if (index === 0) return; // Skip header
            if (row[0]) {
              const category = row[0].toString().trim();
              if (Object.values(SOPCategory).includes(category as SOPCategory)) {
                parsedCategories.push(category as SOPCategory);
              }
            }
          });

          if (parsedCategories.length > 0) {
            categories = parsedCategories;
          }
        }

        resolve({ keywords, companies, categories });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsBinaryString(file);
  });
}

export function generateTemplateXLSX(): void {
  const wb = XLSX.utils.book_new();

  // Keywords Sheet
  const keywordsData = [
    ['Primary Keywords', 'Secondary Keywords', 'Excluded Keywords'],
    ['biosimilar', 'biologics', 'generic'],
    ['monoclonal antibody', 'regulatory approval', 'price'],
    ['adalimumab', 'clinical trial', ''],
  ];
  const keywordsSheet = XLSX.utils.aoa_to_sheet(keywordsData);
  XLSX.utils.book_append_sheet(wb, keywordsSheet, 'Keywords');

  // Companies Sheet
  const companiesData = [
    ['Company Name', 'URLs (comma-separated)', 'Priority (high/medium/low)'],
    ['Amgen', 'https://www.amgen.com/newsroom', 'high'],
    ['Pfizer', 'https://www.pfizer.com/news', 'high'],
    ['Novartis', 'https://www.novartis.com/news', 'medium'],
  ];
  const companiesSheet = XLSX.utils.aoa_to_sheet(companiesData);
  XLSX.utils.book_append_sheet(wb, companiesSheet, 'Companies');

  // Categories Sheet
  const categoriesData = [
    ['Category'],
    [SOPCategory.REGULATORY],
    [SOPCategory.CLINICAL],
    [SOPCategory.MANUFACTURING],
    [SOPCategory.COMMERCIALIZATION],
    [SOPCategory.INTELLECTUAL_PROPERTY],
    [SOPCategory.MARKET_ACCESS],
    [SOPCategory.PHARMACOVIGILANCE],
    [SOPCategory.COMPETITIVE_INTELLIGENCE],
  ];
  const categoriesSheet = XLSX.utils.aoa_to_sheet(categoriesData);
  XLSX.utils.book_append_sheet(wb, categoriesSheet, 'Categories');

  XLSX.writeFile(wb, 'biosimilar-config-template.xlsx');
}
