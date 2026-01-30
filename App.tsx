
import React, { useState, useEffect, useCallback } from 'react';
import { EnquiryAnalysis } from './types';
import { analyzeEnquiry } from './services/geminiService';
import AnalysisCard from './components/AnalysisCard';

const App: React.FC = () => {
  const [enquiryInput, setEnquiryInput] = useState('');
  const [analyses, setAnalyses] = useState<EnquiryAnalysis[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('iron_lady_analyses');
    if (saved) {
      try {
        setAnalyses(JSON.parse(saved).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('iron_lady_analyses', JSON.stringify(analyses));
  }, [analyses]);

  const handleAnalyze = async () => {
    if (!enquiryInput.trim()) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeEnquiry(enquiryInput);
      const newAnalysis: EnquiryAnalysis = {
        id: crypto.randomUUID(),
        enquiryText: enquiryInput,
        intentLevel: result.intentLevel,
        reasoning: result.reasoning,
        followUpMessage: result.followUpMessage,
        timestamp: new Date()
      };

      setAnalyses(prev => [newAnalysis, ...prev]);
      setEnquiryInput('');
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      setAnalyses([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F7F9FC]">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-72 flex-col bg-white border-r border-gray-200 h-screen sticky top-0 overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">Iron Lady</h1>
              <p className="text-[10px] uppercase font-bold text-indigo-500 tracking-widest">Lead Intelligence</p>
            </div>
          </div>

          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Dashboard
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              Enquiries
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              Feedback
            </button>
          </nav>

          <div className="mt-auto pt-8 border-t border-gray-100 mt-64">
             <div className="bg-indigo-600 rounded-xl p-4 text-white">
                <p className="text-xs font-medium opacity-80 mb-2">Powered by</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold">Gemini 3 Flash</span>
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                </div>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 md:px-10 py-8">
        {/* Header Mobile */}
        <div className="flex md:hidden items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h1 className="text-lg font-bold text-gray-900">Iron Lady</h1>
          </div>
          <button className="text-gray-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
        </div>

        {/* Hero Section */}
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Internal Lead Assistant</h2>
          <p className="text-gray-500 max-w-2xl">Analyze incoming customer messages to determine their level of intent and generate professional, empowering responses that match the Iron Lady brand voice.</p>
        </div>

        {/* Input Card */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <label htmlFor="enquiry" className="block text-sm font-semibold text-gray-700">Paste Enquiry Message</label>
              <span className="text-xs text-gray-400 font-medium">{enquiryInput.length} characters</span>
            </div>
            <textarea
              id="enquiry"
              className="w-full min-h-[160px] p-5 text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
              placeholder="e.g. Hi, I'm interested in joining the upcoming cohort. How much does it cost and when does it start?"
              value={enquiryInput}
              onChange={(e) => setEnquiryInput(e.target.value)}
            />
            
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-red-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {error}
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !enquiryInput.trim()}
                className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
                  isAnalyzing || !enquiryInput.trim() 
                  ? 'bg-gray-300 cursor-not-allowed shadow-none' 
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze Lead
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Results List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Analysis History</h3>
            {analyses.length > 0 && (
              <button 
                onClick={clearHistory}
                className="text-xs font-semibold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors"
              >
                Clear History
              </button>
            )}
          </div>

          <div className="space-y-6">
            {analyses.length > 0 ? (
              analyses.map((analysis) => (
                <AnalysisCard 
                  key={analysis.id} 
                  analysis={analysis} 
                  onCopy={handleCopy}
                />
              ))
            ) : (
              <div className="text-center py-24 bg-white border border-dashed border-gray-300 rounded-2xl">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <h4 className="text-gray-900 font-bold mb-1">No enquiries analyzed yet</h4>
                <p className="text-gray-500 text-sm">Paste an enquiry above to start classification.</p>
              </div>
            )}
          </div>
        </section>
        
        {/* Footer */}
        <footer className="mt-20 py-10 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Iron Lady Internal Operations. Confidential.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
