import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModuloInfo } from '../../services/curso';

@Component({
  selector: 'app-modulo-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div [routerLink]="['/modulo', modulo().id]" class="card">
      <div class="card-header">
        <span class="id">{{ modulo().id.replace('modulo-', 'M') }}</span>
        @if (modulo().projeto) {
          <span class="badge">{{ modulo().projeto }}</span>
        }
      </div>
      <h3>{{ modulo().titulo }}</h3>
      <p>{{ modulo().descricao }}</p>
      <div class="card-footer">{{ modulo().aulas.length }} aulas</div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulo-card.component.css',
})
export class ModuloCardComponent {
  modulo = input.required<ModuloInfo>();
}
