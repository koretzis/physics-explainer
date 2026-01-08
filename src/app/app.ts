import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- ΑΠΑΡΑΙΤΗΤΟ: Fix για το ngModel error
import { GeminiService } from './gemini';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- ΑΠΑΡΑΙΤΗΤΟ: Πρέπει να δηλωθεί και εδώ
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Dependency Injection με τον σύγχρονο τρόπο
  private geminiService = inject(GeminiService);

  // State μεταβλητές
  apiKey = '';
  userPrompt = ''; 
  
  // Αποτελέσματα
  simpleText = 'Waiting for input...';
  phdText = 'Waiting for input...';
  
  // UI Flags
  hasKey = false;
  isLoading = false;

  // Αποθήκευση API Key
  saveKey() {
    if (this.apiKey.trim().length > 0) {
      this.geminiService.initialize(this.apiKey);
      this.hasKey = true;
    }
  }

  // Εκκίνηση διαδικασίας εξήγησης
  async startExplaining(event?: Event) {
    // Σταματάμε το reload της σελίδας αν πατήθηκε Enter ή Submit
    if (event) event.preventDefault();
    
    // Αν είναι κενό το prompt, δεν κάνουμε τίποτα
    if (!this.userPrompt.trim()) return;

    this.isLoading = true;
    this.simpleText = 'Generating explanation... 🧠';
    this.phdText = 'Accessing academic database... 📚';

    try {
      // Κλήση στο Service
      const result = await this.geminiService.generateExplanation(this.userPrompt);
      
      // Ενημέρωση UI με τα αποτελέσματα
      this.simpleText = result.simple;
      this.phdText = result.phd;
    } catch (error) {
      console.error('Component Error:', error);
      this.simpleText = 'Something went wrong. Check console for details.';
      this.phdText = 'Error connecting to AI.';
    } finally {
      this.isLoading = false;
    }
  }
}