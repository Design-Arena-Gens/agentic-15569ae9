'use client';

import { Upload, Download } from 'lucide-react';
import { parseXLSXFile, generateTemplateXLSX, ParsedXLSXData } from '@/lib/xlsxParser';

interface FileUploadProps {
  onDataParsed: (data: ParsedXLSXData) => void;
}

export default function FileUpload({ onDataParsed }: FileUploadProps) {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const parsedData = await parseXLSXFile(file);
      onDataParsed(parsedData);
    } catch (error) {
      console.error('Error parsing file:', error);
      alert('Error parsing file. Please ensure it matches the template format.');
    }
  };

  const handleDownloadTemplate = () => {
    generateTemplateXLSX();
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Upload Configuration</h2>
      <div className="space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <label htmlFor="file-upload" className="cursor-pointer">
            <span className="btn-primary inline-block">
              Choose XLSX File
            </span>
            <input
              id="file-upload"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          <p className="mt-2 text-sm text-gray-500">
            Upload your keyword and company configuration file
          </p>
        </div>

        <div className="flex items-center justify-center">
          <button
            onClick={handleDownloadTemplate}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download Template
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Template Format:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <strong>Keywords Sheet:</strong> Primary, Secondary, and Excluded keywords</li>
            <li>• <strong>Companies Sheet:</strong> Company names, URLs, and priority levels</li>
            <li>• <strong>Categories Sheet:</strong> SOP categories to monitor</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
