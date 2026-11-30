import { Component } from '@angular/core';
import { CATEGORIAS, FERRAMENTAS } from '../../dados/ferramentas.data';

@Component({
  selector: 'app-ferramentas',
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// caixa de ferramentas</span>
      <h1>Ferramentas</h1>
      <p>
        Vibe coding não é decorar sintaxe: é saber qual ferramenta resolve cada parte do problema.
        As marcadas com
        <span class="etiqueta">neste site</span> são as que constroem e mantêm o próprio Vibe
        Coding.
      </p>
    </header>

    @for (cat of grupos; track cat.id) {
      <section class="categoria" [attr.aria-labelledby]="'cat-' + cat.id">
        <div class="cabeca">
          <h2 [id]="'cat-' + cat.id">{{ cat.titulo }}</h2>
          <p class="suave">{{ cat.descricao }}</p>
        </div>
        <ul class="grade">
          @for (f of cat.itens; track f.nome) {
            <li>
              <a class="ferramenta" [href]="f.link" target="_blank" rel="noopener noreferrer">
                <span class="nome">
                  {{ f.nome }}
                  <span class="visualmente-oculto">(abre em nova aba)</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
                <span class="descricao">{{ f.descricao }}</span>
                <span class="rodape">
                  <span class="dominio">{{ dominio(f.link) }}</span>
                  @if (f.nesteSite) {
                    <span class="etiqueta">neste site</span>
                  }
                </span>
              </a>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styles: `
    .categoria {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 32px;
      padding: 40px 0;
      border-top: 1px solid var(--cor-borda);
    }
    .cabeca {
      display: grid;
      gap: 8px;
      align-content: start;
    }
    h2 {
      font-size: 20px;
    }
    .cabeca p {
      font-size: 14px;
    }
    .grade {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 12px;
      list-style: none;
    }
    .ferramenta {
      display: flex;
      flex-direction: column;
      gap: 8px;
      height: 100%;
      padding: 18px 20px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      color: var(--cor-texto);
      text-decoration: none;
      transition:
        border-color 0.15s,
        transform 0.15s;
    }
    .ferramenta:hover {
      border-color: var(--cor-destaque-borda);
      transform: translateY(-2px);
      text-decoration: none;
    }
    .nome {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: 600;
    }
    .nome svg {
      flex-shrink: 0;
      color: var(--cor-texto-secundario);
    }
    .ferramenta:hover .nome svg {
      color: var(--cor-destaque);
    }
    .descricao {
      flex: 1;
      font-size: 14.5px;
      color: var(--cor-texto-secundario);
    }
    .rodape {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
    }
    .dominio {
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
    }
    @media (max-width: 800px) {
      .categoria {
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 32px 0;
      }
    }
  `,
})
export class Ferramentas {
  protected readonly grupos = CATEGORIAS.map((cat) => ({
    ...cat,
    itens: FERRAMENTAS.filter((f) => f.categoria === cat.id),
  }));

  protected dominio(link: string): string {
    const url = new URL(link);
    return (url.hostname + url.pathname).replace(/^www\./, '').replace(/\/$/, '');
  }
}
