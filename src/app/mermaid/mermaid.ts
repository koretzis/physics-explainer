import { Component, Input, OnChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import mermaid from 'mermaid';

@Component({
  selector: 'app-mermaid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mermaid-wrapper p-4 bg-gray-900 rounded-xl border border-blue-500/30 shadow-lg overflow-x-auto">
      <h3 class="text-blue-400 text-sm font-bold mb-2 flex items-center gap-2">
        <i class="fas fa-project-diagram"></i> System Logic
      </h3>
      <div #mermaidDiv class="mermaid"></div>
    </div>
  `,
  styles: [`
    .mermaid-wrapper { min-height: 200px; }
  `]
})
export class MermaidComponent implements OnChanges, AfterViewInit {
  @Input() code = ''; // Εδώ θα λαμβάνουμε τον κώδικα από το AI
  @ViewChild('mermaidDiv') mermaidDiv!: ElementRef;

  ngAfterViewInit() {
    // Αρχικοποίηση του Mermaid με Dark Theme
    mermaid.initialize({ 
      startOnLoad: false, 
      theme: 'dark',
      securityLevel: 'loose'
    });
  }

  async ngOnChanges() {
    // Κάθε φορά που αλλάζει το input code, ξαναζωγραφίζουμε
    if (this.code && this.mermaidDiv) {
      try {
        const { svg } = await mermaid.render('graphDiv-' + Date.now(), this.code);
        this.mermaidDiv.nativeElement.innerHTML = svg;
      } catch (e) {
        console.error('Mermaid Error:', e);
        this.mermaidDiv.nativeElement.innerHTML = '<p class="text-red-500 text-xs">Diagram Error</p>';
      }
    }
  }
}