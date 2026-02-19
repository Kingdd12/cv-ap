import React, { useState, useRef } from 'react';
import CVForm from './components/CVForm';
import CVPreview from './components/CVPreview';
import TemplateSelector from './components/TemplateSelector';
import { CVData } from './types';
import { Printer, Download, Upload, Loader2, Layout } from 'lucide-react';
import { extractCVFromPDF } from './services/pdfExtractor';
import { TemplateType } from './types';

const initialData: CVData = {
  personalInfo: {
    fullName: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '(555) 123-4567',
    address: 'San Francisco, CA',
    summary: 'A highly motivated software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and continuous learning.',
    website: 'https://github.com/janedoe',
  },
  experience: [
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      position: 'Senior Frontend Developer',
      startDate: '01/2020',
      endDate: 'Present',
      description: 'Lead the development of a modern React-based dashboard used by over 10,000 daily active users. Improved application performance by 40% through code splitting and lazy loading. Mentored junior developers and established best practices for the frontend team.',
    },
    {
      id: '2',
      company: 'Web Innovators LLC',
      position: 'Web Developer',
      startDate: '06/2017',
      endDate: '12/2019',
      description: 'Developed and maintained multiple client websites using React, Node.js, and PostgreSQL. Collaborated closely with designers to implement pixel-perfect UI components. Integrated third-party APIs for payment processing and analytics.',
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2013',
      endDate: '2017',
    }
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Tailwind CSS', 'GraphQL', 'Git', 'Agile'],
  template: 'modern',
};

export default function App() {
  const [cvData, setCvData] = useState<CVData>(initialData);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setIsExtracting(true);
    try {
      const extractedData = await extractCVFromPDF(file);
      
      const experience = (extractedData.experience || []).map((exp: any) => ({
        ...exp,
        id: crypto.randomUUID()
      }));
      
      const education = (extractedData.education || []).map((edu: any) => ({
        ...edu,
        id: crypto.randomUUID()
      }));

      setCvData({
        personalInfo: {
          fullName: extractedData.personalInfo?.fullName || '',
          email: extractedData.personalInfo?.email || '',
          phone: extractedData.personalInfo?.phone || '',
          address: extractedData.personalInfo?.address || '',
          summary: extractedData.personalInfo?.summary || '',
          website: extractedData.personalInfo?.website || '',
        },
        experience,
        education,
        skills: extractedData.skills || [],
        template: cvData.template
      });
    } catch (error) {
      console.error("Failed to extract CV:", error);
      alert("Failed to extract data from PDF. Please try again.");
    } finally {
      setIsExtracting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header - Hidden when printing */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              CV
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">ProBuilder</h1>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isExtracting}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExtracting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              <span>{isExtracting ? 'Extracting...' : 'Import PDF'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 outline-none"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 print:p-0 print:m-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:block">
          
          {/* Form Section - Hidden when printing */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-8 print:hidden h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-8 custom-scrollbar">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Design & Details</h2>
              <p className="text-slate-500 text-sm mt-1">Choose a style and fill in your info.</p>
            </div>
            
            <TemplateSelector 
              selected={cvData.template} 
              onSelect={(t) => setCvData({ ...cvData, template: t })} 
            />

            <CVForm data={cvData} onChange={setCvData} />
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-7 xl:col-span-8 print:col-span-12 print:w-full">
            <div className="sticky top-24 print:static print:w-full">
              <div className="mb-4 flex items-center justify-between print:hidden">
                <h2 className="text-2xl font-bold text-slate-800">Live Preview</h2>
                <span className="text-xs font-medium px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full">
                  Auto-updating
                </span>
              </div>
              <div className="overflow-x-auto pb-8 print:overflow-visible print:pb-0">
                <div className="min-w-[800px] print:min-w-full">
                  <CVPreview data={cvData} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
