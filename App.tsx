import React, { useState } from 'react';
import { Header } from './components/Header';
import { DraftingForm } from './components/DraftingForm';
import { generateDraft } from './services/geminiService';
import { DraftingRequest } from './types';
import MarkdownRenderer from './components/MarkdownRenderer';
import { useLanguage } from './contexts/LanguageContext';

const App: React.FC = () => {
  const { t } = useLanguage();
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrafting = async (request: DraftingRequest) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const generatedText = await generateDraft(request);
      setResult(generatedText);
    } catch (err: any) {
      setError(err.message || 'Đã xảy ra lỗi không xác định.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      alert(t.copySuccess);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <Header />
      
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden max-w-7xl mx-auto w-full border-x border-slate-200 shadow-xl bg-white my-0 md:my-6 md:rounded-2xl h-full md:h-[calc(100vh-6rem)]">
        
        {/* Left Pane: Input Form */}
        <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-slate-200 h-1/2 md:h-full flex flex-col">
          <DraftingForm onSubmit={handleDrafting} isLoading={isLoading} />
        </div>

        {/* Right Pane: Result View */}
        <div className="w-full md:w-7/12 h-1/2 md:h-full bg-slate-50 flex flex-col relative">
          <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                {t.errorPrefix}{error}
              </div>
            )}

            {!result && !isLoading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-24 h-24 mb-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <p className="text-lg font-medium">{t.emptyTitle}</p>
                <p className="text-sm mt-1">{t.emptyDesc}</p>
              </div>
            )}

            {isLoading && (
              <div className="space-y-6 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                <div className="space-y-3">
                  <div className="h-2 bg-slate-200 rounded"></div>
                  <div className="h-2 bg-slate-200 rounded"></div>
                </div>
                <div className="h-64 bg-slate-200 rounded-lg"></div>
              </div>
            )}

            {result && !isLoading && (
               <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 min-h-full">
                  <MarkdownRenderer content={result} />
               </div>
            )}
          </div>
          
          {/* Action Bar */}
          {result && (
            <div className="absolute bottom-6 right-6 flex gap-3">
              <button 
                onClick={copyToClipboard}
                className="bg-white hover:bg-slate-50 text-slate-700 font-medium py-2 px-4 rounded-lg border border-slate-200 shadow-lg flex items-center gap-2 transition-all hover:-translate-y-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                </svg>
                {t.copyBtn}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
