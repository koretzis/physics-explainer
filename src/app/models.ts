// src/app/models.ts

export interface AiResponse {
  simple: string;
  phd: string;
  mermaid?: string;
}

// Νέο Interface για το Ιστορικό
export interface HistoryItem {
  id: string;
  timestamp: number;
  prompt: string;
  data: AiResponse;
}

export type AppStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AppState {
  apiKey: string;
  userPrompt: string;
  data: AiResponse | null;
  status: AppStatus;
  errorMessage: string | null;
  history: HistoryItem[]; // <--- Νέο πεδίο
}

export const INITIAL_STATE: AppState = {
  apiKey: '',
  userPrompt: '',
  data: null,
  status: 'idle',
  errorMessage: null,
  history: [] // <--- Αρχικοποίηση
};