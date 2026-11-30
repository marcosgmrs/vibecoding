import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { ProgressoService } from '../../core/progresso.service';

@Component({
  selector: 'app-modulos',
  imports: [RouterLink],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// trilha completa</span>
      <h1>Módulos</h1>
      <p>
        {{ curso.modulos.length }} módulos e {{ curso.totalAulas }} aulas, do primeiro prompt ao
        produto no ar. Siga na ordem ou pule para o que precisa agora: o progresso fica salvo neste
        navegador.
      </p>
      @if (progresso.comecou()) {
        <div class="geral" role="group" aria-label="Seu progresso">
          <div class="barra" aria-hidden="true">
            <span [style.width.%]="progresso.percentual()"></span>
          </div>
          <p class="suave">
            {{ progresso.totalConcluidas() }} de {{ curso.totalAulas }} aulas concluídas ({{
              progresso.percentual()
            }}%)
          </p>
        </div>
      }
    </header>

    <ol class="lista">
      @for (m of curso.modulos; track m.id) {
        @let feitas = progresso.feitasNoModulo(m);
        <li>
          <a
            class="modulo"
            [routerLink]="['/modulos', m.id]"
            [class.completo]="feitas === m.aulas.length"
          >
            <span class="numero" aria-hidden="true">{{ doisDigitos(m.id) }}</span>
            <span class="corpo">
              <span class="titulo">
                <span class="visualmente-oculto">Módulo {{ m.id }}: </span>{{ m.titulo }}
              </span>
              <span class="descricao">{{ m.descricao }}</span>
              <span class="meta">
                <span>{{ m.aulas.length }} aulas</span>
                @if (m.projeto) {
                  <span class="etiqueta">projeto: {{ m.projeto }}</span>
                }
                @if (feitas) {
                  <span class="feitas">{{ feitas }}/{{ m.aulas.length }} concluídas</span>
                }
              </span>
              @if (feitas) {
                <span class="barra" aria-hidden="true">
                  <span [style.width.%]="(feitas / m.aulas.length) * 100"></span>
                </span>
              }
            </span>
            <span class="seta" aria-hidden="true">→</span>
          </a>
        </li>
      }
    </ol>
  `,
  styles: `
    .geral {
      display: grid;
      gap: 8px;
      max-width: 420px;
      margin-top: 8px;
    }
    .geral p {
      font-size: 14px;
    }
    .lista {
      list-style: none;
      border-top: 1px solid var(--cor-borda);
    }
    .modulo {
      display: grid;
      grid-template-columns: 72px 1fr auto;
      gap: 20px;
      align-items: start;
      padding: 28px 8px;
      border-bottom: 1px solid var(--cor-borda);
      color: var(--cor-texto);
      text-decoration: none;
      transition: background-color 0.15s;
    }
    .modulo:hover {
      background: var(--cor-fundo-card);
      text-decoration: none;
    }
    .numero {
      font-family: var(--fonte-mono);
      font-size: 36px;
      font-weight: 500;
      line-height: 1;
      color: var(--cor-texto-secundario);
      transition: color 0.15s;
    }
    .modulo:hover .numero,
    .completo .numero {
      color: var(--cor-destaque);
    }
    .corpo {
      display: grid;
      gap: 8px;
    }
    .titulo {
      font-size: 21px;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    .descricao {
      color: var(--cor-texto-secundario);
      max-width: 62ch;
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 16px;
      align-items: center;
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    .feitas {
      color: var(--cor-sucesso);
    }
    .corpo .barra {
      max-width: 240px;
    }
    .seta {
      font-size: 20px;
      color: var(--cor-texto-secundario);
      transition:
        transform 0.15s,
        color 0.15s;
    }
    .modulo:hover .seta {
      color: var(--cor-destaque);
      transform: translateX(4px);
    }
    @media (max-width: 560px) {
      .modulo {
        grid-template-columns: 44px 1fr;
        gap: 14px;
        padding: 22px 0;
      }
      .numero {
        font-size: 24px;
      }
      .seta {
        display: none;
      }
    }
  `,
})
export class Modulos {
  protected readonly curso = inject(CursoService);
  protected readonly progresso = inject(ProgressoService);
  protected readonly doisDigitos = doisDigitos;
}
