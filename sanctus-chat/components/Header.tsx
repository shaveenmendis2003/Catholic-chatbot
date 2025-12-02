import React from 'react';
import { TranslationResource } from '../types';

interface HeaderProps {
  onMenuClick: () => void;
  onDeleteChat: () => void;
  translations: TranslationResource;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onDeleteChat, translations }) => {
  return (
    <header className="sticky top-0 z-10 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          
          <div className="w-8 h-8 rounded-full bg-[#023217] flex items-center justify-center text-white shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M5 8h14"/>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight serif-font">{translations.appTitle}</h1>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">{translations.appSubtitle}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <div className="hidden sm:block">
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md border border-slate-200">
                Gemini 2.5 Flash
              </span>
           </div>
           
           <button
             onClick={onDeleteChat}
             className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
             title="Delete this conversation"
             aria-label="Delete conversation"
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <path d="M3 6h18"/>
               <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
               <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
             </svg>
           </button>
        </div>
      </div>
    </header>
  );
};

export default Header;