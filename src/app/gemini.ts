import { Injectable } from '@angular/core';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: any = null;

  initialize(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    // Χρησιμοποιούμε το 2.5-flash αφού επιβεβαίωσες ότι σου δουλεύει
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  async generateExplanation(prompt: string) {
    if (!this.model) throw new Error('System not initialized. Please enter API Key.');

    const systemPrompt = `
      You are a Physics Explainer. Explain the concept in two ways.
      RETURN ONLY RAW JSON. NO MARKDOWN. NO \`\`\`.
      
      Format:
      {
        "simple": "Simple explanation here...",
        "phd": "Advanced explanation here..."
      }
      
      Concept: "${prompt}"
    `;

    try {
      console.log('Sending prompt to Gemini...');
      const result = await this.model.generateContent(systemPrompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('Raw AI Response:', text); // Για debug

      // Καθαρισμός: Βρίσκουμε το JSON αντικείμενο μέσα στο κείμενο
      // Αυτό αγνοεί τυχόν "```json" που μπορεί να βάλει το AI στην αρχή
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }

      // Parse το καθαρό JSON string
      return JSON.parse(jsonMatch[0]);

    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        simple: 'Error parsing AI response.',
        phd: 'Please check the console logs (F12).'
      };
    }
  }
}