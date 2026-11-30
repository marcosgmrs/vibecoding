import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { ProgressoService } from '../../core/progresso.service';
import { Concluido } from '../../components/concluido/concluido';
import { Prompt } from '../../components/prompt/prompt';
import { Passo, Trilha } from '../../components/trilha/trilha';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-aula',
  imports: [RouterLink, Trilha, Prompt, Concluido],
  templateUrl: './aula.html',
  styleUrl: './aula.css',
})
export class AulaPagina {
  private readonly curso = inject(CursoService);
  protected readonly progresso = inject(ProgressoService);
  protected readonly site = SITE;
  protected readonly doisDigitos = doisDigitos;

  /** :id da rota, entregue pelo withComponentInputBinding() */
  readonly id = input.required<string>();

  protected readonly item = computed(() => this.curso.aula(this.id()));

  protected readonly passos = computed<Passo[]>(() => {
    const item = this.item();
    if (!item) return [{ rotulo: 'Módulos', link: '/modulos' }];
    return [
      { rotulo: 'Módulos', link: '/modulos' },
      { rotulo: `Módulo ${doisDigitos(item.modulo.id)}`, link: `/modulos/${item.modulo.id}` },
      { rotulo: item.aula.titulo },
    ];
  });

  protected readonly concluida = computed(() => this.progresso.concluida(this.id()));

  /** Aula sem texto ainda: mostra um aviso em vez de uma página vazia */
  protected readonly pendente = computed(() =>
    /Conteúdo pendente/i.test(this.item()?.aula.conteudo ?? ''),
  );

  protected readonly mostrarParabens = signal(false);

  protected readonly proximoModulo = computed(() => {
    const atual = this.item()?.modulo;
    if (!atual) return undefined;
    const i = this.curso.modulos.indexOf(atual);
    return this.curso.modulos[i + 1]?.id;
  });

  protected alternarConclusao() {
    const item = this.item();
    if (!item) return;
    const marcou = this.progresso.alternar(item.aula.id);
    if (marcou && this.progresso.moduloCompleto(item.modulo)) {
      this.mostrarParabens.set(true);
    }
  }

  protected imprimir() {
    window.print();
  }
}
