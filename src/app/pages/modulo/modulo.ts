import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { ProgressoService } from '../../core/progresso.service';
import { Passo, Trilha } from '../../components/trilha/trilha';

@Component({
  selector: 'app-modulo',
  imports: [RouterLink, Trilha],
  template: `
    @if (modulo(); as m) {
      @let feitas = progresso.feitasNoModulo(m);
      <header class="pagina-topo">
        <app-trilha [passos]="passos()" />
        <span class="sobretitulo">// módulo {{ doisDigitos(m.id) }}</span>
        <h1>{{ m.titulo }}</h1>
        <p>{{ m.descricao }}</p>
        <div class="meta">
          <span>{{ m.aulas.length }} aulas</span>
          @if (m.projeto) {
            <span class="etiqueta">projeto: {{ m.projeto }}</span>
          }
          <span [class.ok]="feitas === m.aulas.length"
            >{{ feitas }}/{{ m.aulas.length }} concluídas</span
          >
        </div>
        <div class="barra" aria-hidden="true">
          <span [style.width.%]="(feitas / m.aulas.length) * 100"></span>
        </div>
      </header>

      <ol class="aulas">
        @for (a of m.aulas; track a.id; let i = $index) {
          @let feita = progresso.concluida(a.id);
          <li>
            <a [routerLink]="['/aula', a.id]" [class.feita]="feita">
              <span class="indice" aria-hidden="true">{{ feita ? '✓' : doisDigitos(i + 1) }}</span>
              <span class="titulo">{{ a.titulo }}</span>
              @if (feita) {
                <span class="visualmente-oculto">(concluída)</span>
              }
            </a>
          </li>
        }
      </ol>

      <nav class="vizinhos" aria-label="Outros módulos">
        @if (anterior(); as ant) {
          <a [routerLink]="['/modulos', ant.id]">← módulo {{ doisDigitos(ant.id) }}</a>
        }
        @if (proximo(); as prox) {
          <a [routerLink]="['/modulos', prox.id]" class="direita"
            >módulo {{ doisDigitos(prox.id) }} →</a
          >
        }
      </nav>
    } @else {
      <div class="pagina-topo">
        <app-trilha [passos]="passos()" />
        <h1>Módulo não encontrado</h1>
        <p>Confira a lista completa de módulos.</p>
        <a routerLink="/modulos" class="btn btn-primario" style="justify-self: start"
          >Ver os módulos</a
        >
      </div>
    }
  `,
  styles: `
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 16px;
      align-items: center;
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    .ok {
      color: var(--cor-sucesso);
    }
    .pagina-topo .barra {
      max-width: 320px;
    }
    .aulas {
      list-style: none;
      border-top: 1px solid var(--cor-borda);
      max-width: 820px;
    }
    .aulas a {
      display: flex;
      gap: 18px;
      align-items: baseline;
      padding: 16px 8px;
      border-bottom: 1px solid var(--cor-borda);
      color: var(--cor-texto);
      text-decoration: none;
      transition: background-color 0.15s;
    }
    .aulas a:hover {
      background: var(--cor-fundo-card);
      text-decoration: none;
    }
    .indice {
      flex: 0 0 28px;
      font-family: var(--fonte-mono);
      font-size: 14px;
      color: var(--cor-texto-secundario);
    }
    .aulas a:hover .indice {
      color: var(--cor-destaque);
    }
    .feita .indice {
      color: var(--cor-sucesso);
      font-weight: 700;
    }
    .feita .titulo {
      color: var(--cor-texto-secundario);
    }
    .titulo {
      font-size: 17px;
    }
    .vizinhos {
      display: flex;
      gap: 16px;
      max-width: 820px;
      margin-top: 40px;
      font-family: var(--fonte-mono);
      font-size: 14px;
    }
    .direita {
      margin-left: auto;
    }
  `,
})
export class ModuloPagina {
  private readonly curso = inject(CursoService);
  protected readonly progresso = inject(ProgressoService);
  protected readonly doisDigitos = doisDigitos;

  readonly id = input.required<string>();

  protected readonly modulo = computed(() => this.curso.modulo(this.id()));

  private readonly indice = computed(() => this.curso.modulos.findIndex((m) => m.id === this.id()));
  protected readonly anterior = computed(() => this.curso.modulos[this.indice() - 1]);
  protected readonly proximo = computed(() =>
    this.indice() >= 0 ? this.curso.modulos[this.indice() + 1] : undefined,
  );

  protected readonly passos = computed<Passo[]>(() => [
    { rotulo: 'Módulos', link: '/modulos' },
    { rotulo: this.modulo() ? `Módulo ${doisDigitos(this.id())}` : 'Não encontrado' },
  ]);
}
