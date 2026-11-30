import { computed, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

export interface TermoGlossario {
  termo: string;
  definicao: string;
}

/**
 * Termos do glossário, lidos de public/assets/glossario.json.
 * O JSON fica fora do bundle: dá para editar o glossário sem mexer em código.
 *
 * httpResource junta HttpClient e signals: value(), isLoading() e error()
 * já vêm prontos, sem subscribe nem firstValueFrom.
 */
@Injectable({ providedIn: 'root' })
export class GlossarioService {
  private readonly recurso = httpResource<TermoGlossario[]>(() => 'assets/glossario.json', {
    defaultValue: [],
  });

  readonly carregando = this.recurso.isLoading;
  readonly erro = computed(() => this.recurso.error() !== undefined);

  /** Termos em ordem alfabética (pt-BR, ignorando acentos e maiúsculas) */
  readonly termos = computed(() =>
    [...this.recurso.value()].sort((a, b) =>
      a.termo.localeCompare(b.termo, 'pt-BR', { sensitivity: 'base' }),
    ),
  );
}

/** "Domínio" e "dominio" viram a mesma coisa na busca */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Âncora estável para cada termo: "HTTPS / SSL" → "https-ssl" */
export function ancora(termo: string): string {
  return normalizar(termo)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
