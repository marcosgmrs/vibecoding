import { Component, effect, ElementRef, input, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Aviso de módulo concluído. <dialog> nativo com showModal():
 * o navegador cuida do foco, do Esc e de esconder o resto da página
 * dos leitores de tela. Antes era uma <div> "fingindo" ser modal.
 */
@Component({
  selector: 'app-concluido',
  imports: [RouterLink],
  template: `
    <dialog #dialogo aria-labelledby="concluido-titulo" (close)="fechar.emit()">
      <p class="sobretitulo">// módulo {{ numero() }} concluído</p>
      <h2 id="concluido-titulo">Mandou bem.</h2>
      <p>
        Você terminou o módulo <strong>{{ titulo() }}</strong>
      </p>
      <p>O progresso fica salvo neste navegador.</p>
      <div class="acoes">
        @if (proximoModulo(); as proximo) {
          <a
            class="btn btn-primario"
            [routerLink]="['/modulos', proximo]"
            (click)="dialogo.close()"
          >
            Ir para o módulo {{ proximo }}
          </a>
        }
        <button type="button" class="btn" (click)="dialogo.close()">Fechar</button>
      </div>
    </dialog>
  `,
  styles: `
    dialog {
      width: min(440px, calc(100vw - 32px));
      margin: auto;
      padding: 32px;
      border: 1px solid var(--cor-destaque-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      color: var(--cor-texto);
      box-shadow: var(--sombra);
      animation: surgir 0.2s ease-out;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.6);
    }
    h2 {
      margin: 8px 0 12px;
      font-size: 28px;
    }
    p {
      color: var(--cor-texto-secundario);
    }
    strong {
      color: var(--cor-texto);
    }
    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 24px;
    }
  `,
})
export class Concluido {
  readonly numero = input.required<string>();
  readonly titulo = input.required<string>();
  readonly proximoModulo = input<string>();
  readonly fechar = output();

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    effect(() => this.dialogo().nativeElement.showModal());
  }
}
