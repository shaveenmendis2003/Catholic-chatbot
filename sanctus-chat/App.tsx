import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import ChatInput from './components/ChatInput';
import MessageItem from './components/MessageItem';
import SuggestedQuestions from './components/SuggestedQuestions';
import Sidebar from './components/Sidebar';
import { Message, ChatSession, Language } from './types';
import { sendMessageStream, initializeChat } from './services/geminiService';
import { LANGUAGES, TRANSLATIONS } from './constants';

const STORAGE_KEY = 'sanctus-chats-v1';
const LANG_STORAGE_KEY = 'sanctus-lang-v1';

function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState<Language>(LANGUAGES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Get current translation based on language code, fallback to English
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS['en'];

  // Load language preference
  useEffect(() => {
    try {
        const storedLangCode = localStorage.getItem(LANG_STORAGE_KEY);
        if (storedLangCode) {
            const found = LANGUAGES.find(l => l.code === storedLangCode);
            if (found) setCurrentLanguage(found);
        }
    } catch (e) {
        console.error("Failed to load language", e);
    }
  }, []);

  // Set document direction for RTL languages
  useEffect(() => {
    document.documentElement.dir = currentLanguage.dir || 'ltr';
    document.documentElement.lang = currentLanguage.code;
  }, [currentLanguage]);

  // Initial load from local storage for chats
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: ChatSession[] = JSON.parse(stored);
        // Revive Date objects
        const revived = parsed.map(s => ({
          ...s,
          createdAt: new Date(s.createdAt),
          messages: s.messages.map(m => ({ ...m, timestamp: new Date(m.timestamp) }))
        }));
        
        // Sort by date descending (newest on top)
        revived.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        
        setSessions(revived);
        if (revived.length > 0) {
          setCurrentSessionId(revived[0].id);
        } else {
          // Don't auto-create here to avoid translation mismatch before lang loads
          // but we can create one if needed, relying on currentLanguage state
          createNewSession();
        }
      } else {
        createNewSession();
      }
    } catch (e) {
      console.error("Failed to load history", e);
      createNewSession();
    }
  }, []);

  // Save to local storage whenever sessions change
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } else {
      // If sessions array is empty (e.g. after clearing), we should probably update storage too
      // although our logic usually ensures at least one session exists.
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }
  }, [sessions]);

  // Handle Gemini initialization when session or language changes
  useEffect(() => {
    if (!currentSessionId) return;

    const currentSession = sessions.find(s => s.id === currentSessionId);
    if (!currentSession) return;

    // Convert internal message format to Gemini history format
    const history = currentSession.messages
      .filter(m => !m.isStreaming) // Filter out incomplete/streaming messages just in case
      .map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

    try {
      initializeChat(history, currentLanguage.name);
    } catch (e) {
      console.error("Failed to init chat", e);
    }
  }, [currentSessionId, currentLanguage]);

  const handleLanguageChange = (lang: Language) => {
      setCurrentLanguage(lang);
      localStorage.setItem(LANG_STORAGE_KEY, lang.code);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [sessions, currentSessionId, isLoading]);

  const createNewSession = () => {
    const title = TRANSLATIONS[currentLanguage.code]?.newChat || "New Conversation";

    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: title,
      messages: [],
      createdAt: new Date(),
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setIsSidebarOpen(false); // Close mobile sidebar if open
  };

  const handleSelectChat = (id: string) => {
    if (id !== currentSessionId) {
      setCurrentSessionId(id);
      setIsSidebarOpen(false); // Close mobile sidebar
    }
  };

  const handleDeleteChat = (id: string, e?: React.MouseEvent) => {
    // Calculate sessions after deletion
    const updatedSessions = sessions.filter(s => s.id !== id);
    
    // Check if we are deleting the currently active session
    if (id === currentSessionId) {
      if (updatedSessions.length > 0) {
        // Switch to the first available session
        setCurrentSessionId(updatedSessions[0].id);
        setSessions(updatedSessions);
      } else {
        // If all sessions are deleted, create a new one immediately
        const title = TRANSLATIONS[currentLanguage.code]?.newChat || "New Conversation";
        const newSession: ChatSession = {
          id: Date.now().toString(),
          title: title,
          messages: [],
          createdAt: new Date(),
        };
        setSessions([newSession]);
        setCurrentSessionId(newSession.id);
      }
    } else {
      // Just update the list if deleting a background session
      setSessions(updatedSessions);
    }
  };

  const handleClearAllChats = () => {
    if (confirm(t.clearHistoryConfirm)) {
      const title = TRANSLATIONS[currentLanguage.code]?.newChat || "New Conversation";
      const newSession: ChatSession = {
        id: Date.now().toString(),
        title: title,
        messages: [],
        createdAt: new Date(),
      };
      setSessions([newSession]);
      setCurrentSessionId(newSession.id);
      // Explicitly clear storage to be safe, though useEffect handles it
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newSession]));
    }
  };

  const handleDeleteCurrentChat = () => {
    if (currentSessionId && confirm(t.deleteChatConfirm)) {
      handleDeleteChat(currentSessionId);
    }
  };

  const updateCurrentSession = (updater: (session: ChatSession) => ChatSession) => {
    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        return updater(s);
      }
      return s;
    }));
  };

  const handleSendMessage = async (text: string) => {
    if (!currentSessionId) return;

    // 1. Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    let sessionTitleUpdated = false;

    updateCurrentSession(session => {
      // Update title if it's the first message and still generic
      let newTitle = session.title;
      // Simple check to see if title is still the default "New Conversation" in any language or just generic
      // Easier check is if messages length is 0
      if (session.messages.length === 0) {
        newTitle = text.slice(0, 30) + (text.length > 30 ? '...' : '');
        sessionTitleUpdated = true;
      }
      return {
        ...session,
        title: newTitle,
        messages: [...session.messages, userMsg]
      };
    });
    
    setIsLoading(true);

    try {
      // 2. Create placeholder for bot message
      const botMsgId = (Date.now() + 1).toString();
      const botMsgPlaceholder: Message = {
        id: botMsgId,
        role: 'model',
        content: '',
        isStreaming: true,
        timestamp: new Date()
      };

      updateCurrentSession(session => ({
        ...session,
        messages: [...session.messages, botMsgPlaceholder]
      }));

      // 3. Stream response
      let fullResponse = "";
      const stream = sendMessageStream(text);

      for await (const chunk of stream) {
        fullResponse += chunk;
        
        updateCurrentSession(session => ({
          ...session,
          messages: session.messages.map(msg => 
            msg.id === botMsgId 
              ? { ...msg, content: fullResponse } 
              : msg
          )
        }));
      }

      // 4. Finalize message
      updateCurrentSession(session => ({
        ...session,
        messages: session.messages.map(msg => 
          msg.id === botMsgId 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      }));

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMsg: Message = {
        id: Date.now().toString(),
        role: 'model',
        content: '',
        timestamp: new Date()
      };
      
      const actualErrorContent = "I apologize, but I encountered an error while processing your request. Please try again.";
      
      updateCurrentSession(session => ({
        ...session,
        messages: [...session.messages, { ...errorMsg, content: actualErrorContent }]
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const currentMessages = currentSession?.messages || [];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        sessions={sessions}
        currentSessionId={currentSessionId}
        onNewChat={createNewSession}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onClearAll={handleClearAllChats}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        translations={t}
      />

      <div className="flex-1 flex flex-col h-full min-w-0">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)} 
          onDeleteChat={handleDeleteCurrentChat}
          translations={t} 
        />
        
        <main className="flex-1 overflow-y-auto relative scroll-smooth bg-slate-50">
          <div className="max-w-4xl mx-auto w-full min-h-full flex flex-col">
            
            {currentMessages.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <SuggestedQuestions onSelect={handleSendMessage} translations={t} />
              </div>
            ) : (
              <div className="flex-1 px-4 py-6">
                {currentMessages.map((msg) => (
                  <MessageItem key={msg.id} message={msg} />
                ))}
                {isLoading && currentMessages[currentMessages.length - 1]?.role !== 'model' && (
                   <div className="flex w-full mb-6 justify-start animate-pulse">
                      <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#023217]/50"></div>
                          <div className="h-10 w-24 bg-slate-200 rounded-xl"></div>
                      </div>
                   </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </main>

        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} translations={t} />
      </div>
    </div>
  );
}

export default App;