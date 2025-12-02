

import React from 'react';
import { ChatSession, Language, TranslationResource } from '../types';
import { LANGUAGES } from '../constants';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string, e: React.MouseEvent) => void;
  onClearAll: () => void;
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  translations: TranslationResource;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  currentSessionId, 
  onNewChat, 
  onSelectChat, 
  onDeleteChat,
  onClearAll,
  isOpen,
  onClose,
  currentLanguage,
  onLanguageChange,
  translations
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed md:static inset-y-0 left-0 z-30 w-72 bg-slate-900 text-slate-100 transform transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col h-full
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-4 flex-none">
          <button
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 768) onClose();
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#023217] hover:bg-[#01210f] text-white py-3 px-4 rounded-xl transition-colors shadow-md font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            {translations.newChat}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1 custom-scrollbar">
          {sessions.length === 0 && (
             <div className="text-center text-slate-500 text-sm mt-10 px-4">
                {translations.noHistory}
             </div>
          )}
          
          {sessions.map((session) => (
            <div
              key={session.id}
              onClick={() => {
                onSelectChat(session.id);
                if (window.innerWidth < 768) onClose();
              }}
              className={`group flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-colors text-sm
                ${currentSessionId === session.id 
                  ? 'bg-slate-800 text-white' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}
              `}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 opacity-70"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              
              <span className="flex-1 truncate font-medium">
                {session.title}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if(confirm(translations.deleteChatConfirm)) {
                     onDeleteChat(session.id, e);
                  }
                }}
                className={`p-1.5 rounded-md text-slate-500 hover:text-red-400 hover:bg-slate-700 opacity-0 group-hover:opacity-100 transition-all
                  ${currentSessionId === session.id ? 'opacity-100' : ''}
                `}
                title="Delete chat"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-800 flex-none space-y-4">
           {sessions.length > 0 && (
              <button
                onClick={onClearAll}
                className="w-full flex items-center gap-2 text-slate-400 hover:text-red-400 text-xs font-medium py-2 px-1 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                {translations.clearHistory}
              </button>
           )}

           {/* Language Selector */}
           <div className="space-y-1">
             <label htmlFor="language-select" className="text-xs text-slate-500 font-medium ml-1">{translations.languageLabel}</label>
             <div className="relative">
               <select
                 id="language-select"
                 value={currentLanguage.code}
                 onChange={(e) => {
                    const lang = LANGUAGES.find(l => l.code === e.target.value);
                    if (lang) onLanguageChange(lang);
                 }}
                 className="w-full bg-slate-800 text-slate-200 text-sm rounded-lg border border-slate-700 px-3 py-2 appearance-none focus:outline-none focus:ring-1 focus:ring-[#023217] focus:border-[#023217] cursor-pointer"
               >
                 {LANGUAGES.map((lang) => (
                   <option key={lang.code} value={lang.code}>
                     {lang.native} ({lang.name})
                   </option>
                 ))}
               </select>
               <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                 <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                 </svg>
               </div>
             </div>
           </div>

           <div className="flex items-center gap-3 text-xs text-slate-500 pt-2 border-t border-slate-800">
             <div className="w-8 h-8 rounded-full bg-[#023217] flex items-center justify-center text-white">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M5 8h14"/></svg>
             </div>
             <div>
               <p className="font-semibold text-slate-400">{translations.appTitle}</p>
               <p>{translations.appSubtitle}</p>
             </div>
           </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;