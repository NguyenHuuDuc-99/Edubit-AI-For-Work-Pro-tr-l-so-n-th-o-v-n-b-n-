import React, { useState } from 'react';
import { ToneType, DocType, DraftingRequest } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface DraftingFormProps {
  onSubmit: (data: DraftingRequest) => void;
  isLoading: boolean;
}

export const DraftingForm: React.FC<DraftingFormProps> = ({ onSubmit, isLoading }) => {
  const { t, language } = useLanguage();
  const [content, setContent] = useState('');
  const [tone, setTone] = useState<ToneType>(ToneType.AUTO);
  const [type, setType] = useState<DocType>(DocType.AUTO);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit({ content, tone, type, language });
  };

  const handleTemplateClick = (prompt: string) => {
    setContent(prompt);
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 md:p-8 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-2">{t.requestTitle}</h2>
        <p className="text-sm text-slate-500">{t.requestDesc}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
        <div className="flex-1 min-h-[150px]">
          <textarea
            className="w-full h-full p-4 text-slate-700 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none bg-slate-50 placeholder:text-slate-400 text-base leading-relaxed shadow-inner"
            placeholder={t.placeholder}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t.docTypeLabel}</label>
            <div className="relative">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as DocType)}
                className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm font-medium"
                disabled={isLoading}
              >
                {Object.values(DocType).map((key) => (
                  <option key={key} value={key}>{t.docTypes[key]}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t.toneLabel}</label>
            <div className="relative">
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as ToneType)}
                className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm font-medium"
                disabled={isLoading}
              >
                {Object.values(ToneType).map((key) => (
                  <option key={key} value={key}>{t.tones[key]}</option>
                ))}
              </select>
               <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{t.quickTemplates}</p>
            <div className="flex flex-wrap gap-2">
                {t.templates.map((tpl) => (
                    <button
                        key={tpl.label}
                        type="button"
                        onClick={() => handleTemplateClick(tpl.prompt)}
                        disabled={isLoading}
                        className="text-xs bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 px-3 py-1.5 rounded-full border border-slate-200 transition-colors"
                    >
                        {tpl.label}
                    </button>
                ))}
            </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          className={`mt-4 w-full py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 font-semibold text-white shadow-lg transition-all ${
            isLoading || !content.trim()
              ? 'bg-slate-300 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t.loadingBtn}
            </>
          ) : (
            <>
              <span>{t.submitBtn}</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
