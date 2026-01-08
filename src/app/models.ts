// 1. Τι περιμένουμε από το AI (Contract)
export interface AiResponse {
  simple: string;
  phd: string;
  mermaid?: string; // Προαιρετικό, γιατί μπορεί να σκάσει
}

// 2. Οι πιθανές καταστάσεις της εφαρμογής (Finite State Machine logic)
export type AppStatus = 'idle' | 'loading' | 'success' | 'error';

// 3. Το κεντρικό State της εφαρμογής
export interface AppState {
  apiKey: string;
  userPrompt: string;
  data: AiResponse | null;
  status: AppStatus;
  errorMessage: string | null;
}

// 4. Initial State (για να ξεκινάμε καθαρά)
export const INITIAL_STATE: AppState = {
  apiKey: '',
  userPrompt: '',
  data: null,
  status: 'idle',
  errorMessage: null
};