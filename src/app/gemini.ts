import { Injectable } from '@angular/core';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AiResponse } from './models'; // Import το interface

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: any = null;

  initialize(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  // Επιστρέφει Promise<AiResponse> για Type Safety
  async generateExplanation(prompt: string): Promise<AiResponse> {
    if (!this.model) throw new Error('System not initialized.');

    const systemPrompt = `
      You are a Physics Explainer. Explain the concept in two ways AND provide a Mermaid.js diagram.
      RETURN ONLY RAW JSON. NO MARKDOWN. NO \`\`\`.
      
      Format:
      {
        "simple": "Simple explanation (emojis allowed)...",
        "phd": "Advanced explanation (LaTeX allowed)...",
        "mermaid": "graph TD; A[Concept] --> B[Result]; ..." 
      }
      
      IMPORTANT: The "mermaid" field must contain VALID Mermaid.js code syntax (graph TD, sequenceDiagram, etc). Do not use backticks inside the JSON string.
      
      Concept: "${prompt}"
    `;

    try {
      const result = await this.model.generateContent(systemPrompt);
      const text = result.response.text();
      
      // Regex για να βρούμε το JSON object
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      
      if (!jsonMatch) throw new Error('No JSON found in response');

      const parsed = JSON.parse(jsonMatch[0]);

      // Επιστροφή με βάση το Contract μας
      return {
        simple: parsed.simple || 'No simple explanation provided.',
        phd: parsed.phd || 'No PhD explanation provided.',
        mermaid: parsed.mermaid // Μπορεί να είναι undefined
      };

    } catch (error) {
      console.error('AI Service Error:', error);
      throw error; // Το πετάμε στο Component να το διαχειριστεί
    }
  }
}