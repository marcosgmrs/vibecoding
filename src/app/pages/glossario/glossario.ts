import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ancora, GlossarioService, normalizar, TermoGlossario } from '../../core/glossario.service';

interface Letra {
  letra: string;
  termos: TermoGlossario[];
}

@Component({
  selector: 'app-glossario',
  imports: [RouterLink],
  templateUrl: './glossario.html',
  styleUrl: './glossario.css',
})
export class Glossario {
  private readonly router = inject(Router);
  protected readonly glossario = inject(GlossarioService);
  protected readonly ancora = ancora;

  /** ?q= da URL (withComponentInputBinding): a busca vira um link compartilhável, como no OPI-RJ */
  readonly q = input<string>();

  /** Começa com o valor da URL e segue o que a pessoa digita */
  protected readonly busca = linkedSignal(() => this.q() ?? '');

  protected readonly filtrados = computed(() => {
    const termo = normalizar(this.busca());
    const todos = this.glossario.termos();
    if (!termo) return todos;
    return todos.filter((t) => normalizar(`${t.termo} ${t.definicao}`).includes(termo));
  });

  protected readonly porLetra = computed<Letra[]>(() => {
    const grupos = new Map<string, TermoGlossario[]>();
    for (const t of this.filtrados()) {
      const letra = normalizar(t.termo).charAt(0).toUpperCase();
      grupos.set(letra, [...(grupos.get(letra) ?? []), t]);
    }
    return [...grupos].map(([letra, termos]) => ({ letra, termos }));
  });

  protected digitar(valor: string) {
    this.busca.set(valor);
    // replaceUrl: digitar não enche o histórico do "voltar"
    this.router.navigate([], { queryParams: { q: valor || null }, replaceUrl: true });
  }
}
