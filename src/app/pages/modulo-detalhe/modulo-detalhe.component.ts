import { Component, inject, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, ModuloInfo } from '../../services/curso';
import { AulaCardComponent } from '../../components/aula-card/aula-card.component';

@Component({
  selector: 'app-modulo-detalhe',
  standalone: true,
  imports: [RouterLink, AulaCardComponent],
  template: `
    <div class="container">
      <a routerLink="/modulos" class="back-link">← Todos os módulos</a>

      @if (cursoService.modulosResource.isLoading()) {
        <div class="loading-state">
          <div class="skeleton-title"></div>
          <div class="skeleton-text"></div>
        </div>
      } @else if (modulo()) {
        <header class="header">
          <span class="badge">{{ modulo()?.projeto || 'Conceitos' }}</span>
          <h1>{{ modulo()?.titulo }}</h1>
          <p>{{ modulo()?.descricao }}</p>
        </header>

        <div class="aulas-list">
          @for (aula of modulo()?.aulas; track aula.id; let i = $index) {
            <app-aula-card [aula]="aula" [index]="i + 1" />
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulo-detalhe.component.css',
})
export default class ModuloDetalheComponent {
  public cursoService = inject(CursoService);
  id = input.required<string>();

  modulo = computed(() => {
    const modulos = this.cursoService.modulosResource.value();
    return modulos?.find((m: ModuloInfo) => m.id === this.id()); // Tipagem explícita para 'm'
  });
}
