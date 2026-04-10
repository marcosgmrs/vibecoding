import { Component, inject, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService } from '../../services/curso';

@Component({
  selector: 'app-aula',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (aula()) {
      <article class="aula-view">
        <header class="aula-header">
          <a routerLink="/modulos" class="back-btn">← Voltar aos Módulos</a>
          <h1>{{ aula()?.titulo }}</h1>
        </header>

        <section class="aula-content" [innerHTML]="aula()?.conteudo"></section>

        <footer class="aula-nav">
          @if (anterior()) { <a [routerLink]="['/aula', anterior()]" class="nav-btn">Anterior</a> }
          @else { <div></div> }
          
          @if (proxima()) { <a [routerLink]="['/aula', proxima()]" class="nav-btn primary">Próxima Aula</a> }
        </footer>
      </article>
    }
  `,
  styleUrl: './aula.component.css'
})
export default class AulaComponent {
  private cursoService = inject(CursoService);
  id = input.required<string>(); // Vinculado ao param da rota

  aula = computed(() => this.cursoService.getAula(this.id()));
  proxima = computed(() => this.cursoService.getProximaAula(this.id()));
  anterior = computed(() => this.cursoService.getAulaAnterior(this.id()));
}