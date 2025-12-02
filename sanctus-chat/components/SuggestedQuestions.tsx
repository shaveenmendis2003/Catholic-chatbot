
import React from 'react';
import { SuggestedQuestion, TranslationResource } from '../types';

interface SuggestedQuestionsProps {
  onSelect: (query: string) => void;
  translations: TranslationResource;
}

const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({ onSelect, translations }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8 animate-fade-in">
      <div className="mb-8 p-4 rounded-full bg-green-50 text-[#023217]">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M5 8h14"/>
        </svg>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 serif-font">{translations.welcomeTitle}</h2>
      <p className="text-slate-500 max-w-md mb-8">
        {translations.welcomeMessage}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {translations.suggestedQuestions.map((q: SuggestedQuestion, idx: number) => (
          <button
            key={idx}
            onClick={() => onSelect(q.query)}
            className="text-left p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#023217] transition-all duration-200 shadow-sm group"
          >
            <span className="block font-semibold text-slate-700 text-sm mb-1 group-hover:text-[#023217]">
              {q.label}
            </span>
            <span className="block text-xs text-slate-500">
              {q.query}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;
