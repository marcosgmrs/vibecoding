import { Component, input, signal } from '@angular/core';

/**
 * Prompt pronto para testar numa IA, com botão de copiar.
 * O aviso "Copiado" é anunciado por leitores de tela (aria-live).
 */
@Component({
  selector: 'app-prompt',
  template: `
    <figure>
      <figcaption>
        <span class="sobretitulo">prompt para testar</span>
        <button type="button" class="btn btn-pequeno nao-imprimir" (click)="copiar()">
          {{ copiado() ? 'Copiado ✓' : 'Copiar' }}
        </button>
      </figcaption>
      <p><span class="seta" aria-hidden="true">&gt;</span>{{ texto() }}</p>
      <span class="visualmente-oculto" aria-live="polite">{{
        copiado() ? 'Prompt copiado' : ''
      }}</span>
    </figure>
  `,
  styles: `
    figure {
      border: 1px solid var(--cor-destaque-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-destaque-suave);
      overflow: hidden;
    }
    figcaption {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px 10px 20px;
      border-bottom: 1px solid var(--cor-destaque-borda);
    }
    p {
      display: flex;
      gap: 12px;
      padding: 18px 20px 20px;
      font-family: var(--fonte-mono);
      font-size: 14.5px;
      line-height: 1.7;
    }
    .seta {
      color: var(--cor-destaque);
      font-weight: 700;
    }
  `,
})
export class Prompt {
  /** O texto das aulas vem como 'Peça à IA: "..."'; aqui fica só o prompt */
  readonly texto = input.required({ transform: limparPrompt });
  protected readonly copiado = signal(false);

  protected async copiar() {
    try {
      await navigator.clipboard.writeText(this.texto());
      this.copiado.set(true);
      setTimeout(() => this.copiado.set(false), 2000);
    } catch {
      /* sem permissão de área de transferência: o texto continua selecionável */
    }
  }
}

export function limparPrompt(bruto: string): string {
  return bruto
    .replace(/^Peça à IA:\s*/i, '')
    .replace(/^["“](.*)["”]$/s, '$1')
    .trim();
}
