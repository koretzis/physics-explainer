// src/app/models.ts
export interface AiResponse {
  simple: string;
  phd: string;
  mermaid?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  prompt: string;
  data: AiResponse;
}

export type AppStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AppState {
  apiKey: string;      // Gemini Key
  instantDbId: string; // InstantDB App ID (New)
  userPrompt: string;
  data: AiResponse | null;
  status: AppStatus;
  errorMessage: string | null;
}

export const INITIAL_STATE: AppState = {
  apiKey: '',
  instantDbId: '',
  userPrompt: '',
  data: null,
  status: 'idle',
  errorMessage: null
};