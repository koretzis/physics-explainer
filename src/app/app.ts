import { Component, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from './gemini';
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

  state = signal<AppState>(INITIAL_STATE);

  // Computed Selectors
  hasKey = computed(() => !!this.state().apiKey);
  isLoading = computed(() => this.state().status === 'loading');
  hasData = computed(() => this.state().status === 'success' && this.state().data !== null);
  
  simpleText = computed(() => this.state().data?.simple || 'Waiting for input...');
  phdText = computed(() => this.state().data?.phd || 'Waiting for input...');
  mermaidCode = computed(() => this.state().data?.mermaid || '');
  
  // History Selector (Ταξινομημένο χρονολογικά, πιο πρόσφατο πρώτο)
  history = computed(() => this.state().history.sort((a, b) => b.timestamp - a.timestamp));

  constructor() {
    // Effect: Load History from LocalStorage on Init
    const saved = localStorage.getItem('vibe_history');
    if (saved) {
      this.state.update(s => ({ ...s, history: JSON.parse(saved) }));
    }

    // Effect: Save History to LocalStorage whenever it changes
    effect(() => {
      localStorage.setItem('vibe_history', JSON.stringify(this.state().history));
    });
  }

  saveKey(keyInput: string) {
    if (!keyInput.trim()) return;
    this.geminiService.initialize(keyInput);
    this.state.update(s => ({ ...s, apiKey: keyInput }));
  }

  onPromptChange(newValue: string) {
    this.state.update(s => ({ ...s, userPrompt: newValue }));
  }

  async startExplaining(event?: Event) {
    if (event) event.preventDefault();
    
    const prompt = this.state().userPrompt;
    if (!prompt.trim()) return;

    this.state.update(s => ({ ...s, status: 'loading', errorMessage: null }));

    try {
      const result = await this.geminiService.generateExplanation(prompt);
      
      // Δημιουργία History Item
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        prompt: prompt,
        data: result
      };

      // Update State (Data + History)
      this.state.update(s => ({
        ...s,
        status: 'success',
        data: result,
        history: [newItem, ...s.history] // Προσθήκη στην αρχή
      }));

    } catch (error) {
      this.state.update(s => ({
        ...s,
        status: 'error',
        errorMessage: 'Failed to generate explanation.'
      }));
    }
  }

  // --- FEATURE: RESTORE HISTORY ---
  loadFromHistory(item: HistoryItem) {
    this.state.update(s => ({
      ...s,
      userPrompt: item.prompt,
      data: item.data,
      status: 'success'
    }));
    // Scroll to top smooth
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- FEATURE: TEXT TO SPEECH (Physgital) ---
  speak(text: string) {
    if ('speechSynthesis' in window) {
      // Σταματάμε αν μιλάει ήδη
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US'; // Μπορείς να βάλεις λογική detection
      utterance.rate = 1;       // Ταχύτητα ομιλίας
      utterance.pitch = 1;

      window.speechSynthesis.speak(utterance);
    } else {
      alert('Your browser does not support Text-to-Speech!');
    }
  }
}