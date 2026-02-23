import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'vi' ? 'en' : 'vi');
  };

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
          E
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 tracking-tight">{t.appTitle} <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-1 align-middle">PRO</span></h1>
          <p className="text-xs text-slate-500 font-medium">{t.appSubtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
           <span>{t.decree}</span>
           <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
           <span>{t.minto}</span>
        </div>
        
        <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block"></div>

        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full transition-colors text-xs font-bold"
        >
           <span className={language === 'vi' ? 'text-indigo-600' : 'text-slate-400'}>VI</span>
           <span className="text-slate-300">/</span>
           <span className={language === 'en' ? 'text-indigo-600' : 'text-slate-400'}>EN</span>
        </button>
      </div>
    </header>
  );
};
