import React from 'react';

const IconTranslate: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m4 13l4-4M19 17v2a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19l-4-4m-6 0a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const IconSwitch: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
    </svg>
);


interface HeaderProps {
    direction: 'ko-en' | 'en-ko';
    onToggleDirection: () => void;
}

export const Header: React.FC<HeaderProps> = ({ direction, onToggleDirection }) => {
  return (
    <header className="bg-slate-900 shadow-md flex-shrink-0">
      <div className="container mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <IconTranslate className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-slate-100">
            Business Translator
            </h1>
        </div>
        <button 
          onClick={onToggleDirection}
          className="flex items-center gap-2 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors duration-200"
          aria-label="Toggle translation direction"
        >
          <span className="font-semibold text-lg text-slate-300">
            {direction === 'ko-en' ? '🇰🇷' : '🇺🇸'}
          </span>
          <IconSwitch className="w-5 h-5 text-blue-400" />
          <span className="font-semibold text-lg text-slate-300">
            {direction === 'ko-en' ? '🇺🇸' : '🇰🇷'}
          </span>
        </button>
      </div>
    </header>
  );
};