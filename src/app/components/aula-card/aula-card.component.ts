import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AulaInfo } from '../../services/curso';

@Component({
  selector: 'app-aula-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div [routerLink]="['/aula', aula().id]" class="aula-item" [class.concluida]="aula().concluida">
      <div class="status-indicator">
        @if (aula().concluida) { <span class="check">✓</span> }
        @else { <span class="dot"></span> }
      </div>
      <span class="aula-titulo">{{ aula().titulo }}</span>
      <span class="arrow">→</span>
    </div>
  `,
  styleUrl: './aula-card.component.css'
})
export class AulaCardComponent {
  aula = input.required<AulaInfo>();
}