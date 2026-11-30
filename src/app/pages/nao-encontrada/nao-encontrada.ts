import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PaletaService } from '../../layout/paleta/paleta';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <div class="pagina-topo">
      <pre class="erro" aria-hidden="true"><span class="p">&gt;</span> cd {{ caminho }}
<span class="e">erro: caminho não encontrado (404)</span></pre>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado. Procure pela busca ou volte para a trilha.</p>
      <div class="acoes">
        <button type="button" class="btn btn-primario" (click)="paleta.aberta.set(true)">
          Buscar no site
        </button>
        <a routerLink="/modulos" class="btn">Ver os módulos</a>
      </div>
    </div>
  `,
  styles: `
    .erro {
      padding: 16px 20px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      font-size: 14px;
      white-space: pre-wrap;
      word-break: break-all;
    }
    .p {
      color: var(--cor-destaque);
      font-weight: 700;
    }
    .e {
      color: var(--cor-texto-secundario);
    }
    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 8px;
    }
  `,
})
export class NaoEncontrada {
  protected readonly paleta = inject(PaletaService);
  private readonly router = inject(Router);
  // Durante a navegação o router.url ainda é o endereço anterior; o destino está na navegação em curso
  protected readonly caminho =
    this.router.currentNavigation()?.finalUrl?.toString() ?? this.router.url;
}
