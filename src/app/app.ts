import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from './gemini';
import { MermaidComponent } from './mermaid/mermaid';
import { AppState, INITIAL_STATE } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, MermaidComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private geminiService = inject(GeminiService);

  // 1. The Single Source of Truth (Signal)
  state = signal<AppState>(INITIAL_STATE);

  // 2. Computed Signals (Selectors) - Υπολογίζονται αυτόματα όταν αλλάζει το state
  hasKey = computed(() => !!this.state().apiKey);
  isLoading = computed(() => this.state().status === 'loading');
  hasData = computed(() => this.state().status === 'success' && this.state().data !== null);
  
  // Helpers για να μη γράφουμε μακριά paths στο HTML
  simpleText = computed(() => this.state().data?.simple || 'Waiting for input...');
  phdText = computed(() => this.state().data?.phd || 'Waiting for input...');
  mermaidCode = computed(() => this.state().data?.mermaid || '');

  // 3. Actions (State Mutations)
  
  saveKey(keyInput: string) {
    if (!keyInput.trim()) return;
    
    // Init Service
    this.geminiService.initialize(keyInput);
    
    // Immutable Update του State
    this.state.update(current => ({
      ...current,
      apiKey: keyInput
    }));
  }

  async startExplaining(event?: Event) {
    if (event) event.preventDefault();
    
    const prompt = this.state().userPrompt;
    if (!prompt.trim()) return;

    // Set Loading State
    this.state.update(s => ({ ...s, status: 'loading', errorMessage: null }));

    try {
      const result = await this.geminiService.generateExplanation(prompt);
      
      // Set Success State
      this.state.update(s => ({
        ...s,
        status: 'success',
        data: result
      }));

    } catch (error) {
      // Set Error State
      this.state.update(s => ({
        ...s,
        status: 'error',
        errorMessage: 'Failed to generate explanation. Please try again.'
      }));
    }
  }

  // Χειρισμός του input binding (επειδή το ngModel θέλει getter/setter ή απευθείας μεταβλητή)
  // Εδώ κάνουμε ένα μικρό update στο userPrompt του state
  onPromptChange(newValue: string) {
    this.state.update(s => ({ ...s, userPrompt: newValue }));
  }
}