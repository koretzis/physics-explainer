import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from './gemini';
import { InstantdbService } from '../services/instantdb';
import { MermaidComponent } from './mermaid/mermaid';
import { AppState, INITIAL_STATE, HistoryItem } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, MermaidComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private geminiService = inject(GeminiService);
  private instantDbService = inject(InstantdbService);

  // Κεντρικό State
  state = signal<AppState>(INITIAL_STATE);

  // Προσωρινά inputs για τη φόρμα Login
  inputApiKey = '';
  inputAppId = '';

  // Computed Selectors
  // Τώρα ελέγχουμε αν υπάρχουν ΚΑΙ τα δύο κλειδιά
  hasAccess = computed(() => !!this.state().apiKey && !!this.state().instantDbId);
  
  isLoading = computed(() => this.state().status === 'loading');
  hasData = computed(() => this.state().status === 'success' && this.state().data !== null);
  
  simpleText = computed(() => this.state().data?.simple || 'Waiting for input...');
  phdText = computed(() => this.state().data?.phd || 'Waiting for input...');
  mermaidCode = computed(() => this.state().data?.mermaid || '');
  
  // Το history έρχεται live από το InstantDB Service
  history = computed(() => {
    const dbItems = this.instantDbService.historySignal();
    return dbItems.sort((a, b) => b.timestamp - a.timestamp);
  });

  // --- ACTIONS ---

  // Καλείται όταν πατήσει "Connect to Mainframe"
  connectSystem() {
    if (!this.inputApiKey.trim() || !this.inputAppId.trim()) {
      alert('Both Gemini API Key and InstantDB App ID are required.');
      return;
    }

    // 1. Initialize Services
    this.geminiService.initialize(this.inputApiKey);
    this.instantDbService.initialize(this.inputAppId);

    // 2. Update State (Lock in the keys)
    this.state.update(s => ({ 
      ...s, 
      apiKey: this.inputApiKey,
      instantDbId: this.inputAppId
    }));
  }

  // Αλλαγή στο κείμενο αναζήτησης
  onPromptChange(newValue: string) {
    this.state.update(s => ({ ...s, userPrompt: newValue }));
  }

  // Κυρίως Λογική: AI Request -> DB Save
  async startExplaining(event?: Event) {
    if (event) event.preventDefault();
    
    const prompt = this.state().userPrompt;
    if (!prompt.trim()) return;

    this.state.update(s => ({ ...s, status: 'loading', errorMessage: null }));

    try {
      // 1. Ζητάμε εξήγηση από το AI
      const result = await this.geminiService.generateExplanation(prompt);
      
      // 2. Φτιάχνουμε το αντικείμενο ιστορικού
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        prompt: prompt,
        data: result
      };

      // 3. Το στέλνουμε στο Cloud Database
      this.instantDbService.addHistoryItem(newItem);

      // 4. Ενημερώνουμε το UI
      this.state.update(s => ({
        ...s,
        status: 'success',
        data: result
      }));

    } catch (error) {
      console.error(error);
      this.state.update(s => ({
        ...s,
        status: 'error',
        errorMessage: 'Failed to generate explanation. Check your API Key.'
      }));
    }
  }

  // Φόρτωση από το ιστορικό
  loadFromHistory(item: HistoryItem) {
    this.state.update(s => ({
      ...s,
      userPrompt: item.prompt,
      data: item.data,
      status: 'success'
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Voice Synthesis
  speak(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US'; 
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-Speech not supported locally.');
    }
  }
}