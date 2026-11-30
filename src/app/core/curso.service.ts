import { Injectable } from '@angular/core';
import { Aula, MODULOS, Modulo } from '../dados/curso.data';

/** Uma aula com o "endereço" dela no curso (módulo, posição, vizinhas). */
export interface AulaNoCurso {
  aula: Aula;
  modulo: Modulo;
  /** Posição dentro do módulo, começando em 1 */
  numero: number;
  anterior?: Aula;
  proxima?: Aula;
}

/**
 * Consultas sobre o conteúdo do curso.
 * Os dados são estáticos (src/app/dados/curso.data.ts), então não há
 * carregamento nem "skeleton": tudo já está no bundle e responde na hora.
 */
@Injectable({ providedIn: 'root' })
export class CursoService {
  readonly modulos: readonly Modulo[] = MODULOS;

  /** Todas as aulas em ordem, já com o módulo de cada uma */
  readonly trilha: readonly AulaNoCurso[] = this.montarTrilha();

  readonly totalAulas = this.trilha.length;

  private readonly porId = new Map(this.trilha.map((item) => [item.aula.id, item]));

  modulo(id: string): Modulo | undefined {
    return this.modulos.find((m) => m.id === id);
  }

  aula(id: string): AulaNoCurso | undefined {
    return this.porId.get(id);
  }

  private montarTrilha(): AulaNoCurso[] {
    const lista = MODULOS.flatMap((modulo) =>
      modulo.aulas.map((aula, i) => ({ aula, modulo, numero: i + 1 })),
    );
    return lista.map((item, i) => ({
      ...item,
      anterior: lista[i - 1]?.aula,
      proxima: lista[i + 1]?.aula,
    }));
  }
}

/** "1" → "01": números de módulo em duas casas, como num editor */
export function doisDigitos(valor: string | number): string {
  return String(valor).padStart(2, '0');
}
