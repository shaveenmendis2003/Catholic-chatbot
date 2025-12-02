

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  isStreaming?: boolean;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export interface SuggestedQuestion {
  label: string;
  query: string;
}

export interface Language {
  code: string;
  name: string;
  native: string;
  dir?: 'ltr' | 'rtl';
}

export interface TranslationResource {
  appTitle: string;
  appSubtitle: string;
  newChat: string;
  inputPlaceholder: string;
  disclaimer: string;
  welcomeTitle: string;
  welcomeMessage: string;
  noHistory: string;
  deleteChatConfirm: string;
  clearHistory: string;
  clearHistoryConfirm: string;
  languageLabel: string;
  suggestedQuestions: SuggestedQuestion[];
}