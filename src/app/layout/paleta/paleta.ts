import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  Injectable,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { GlossarioService, normalizar } from '../../core/glossario.service';
import { ProgressoService } from '../../core/progresso.service';
import { TemaService } from '../../core/tema.service';
import { FERRAMENTAS } from '../../dados/ferramentas.data';

/** Quem abre a paleta: o atalho de teclado ou o botão "Buscar" do cabeçalho */
@Injectable({ providedIn: 'root' })
export class PaletaService {
  readonly aberta = signal(false);
}

type Grupo = 'Ações' | 'Páginas' | 'Módulos' | 'Aulas' | 'Glossário' | 'Ferramentas';

interface Comando {
  grupo: Grupo;
  rotulo: string;
  detalhe?: string;
  /** Texto usado na busca (rótulo + detalhe, sem acentos) */
  chave: string;
  executar: () => void;
}

const LIMITE = 40;

/**
 * Paleta de comandos (Ctrl+K ou /), trazida da Intranet SEDSODH.
 * Procura em páginas, módulos, aulas, termos do glossário e ferramentas.
 *
 * Acessibilidade: <dialog> nativo com showModal() (foco preso, Esc fecha),
 * campo com role="combobox" e lista role="listbox" navegável pelas setas.
 */
@Component({
  selector: 'app-paleta',
  templateUrl: './paleta.html',
  styleUrl: './paleta.css',
  host: { '(document:keydown)': 'atalho($event)' },
})
export class Paleta {
  private readonly router = inject(Router);
  private readonly curso = inject(CursoService);
  private readonly glossario = inject(GlossarioService);
  private readonly progresso = inject(ProgressoService);
  private readonly tema = inject(TemaService);
  protected readonly paleta = inject(PaletaService);

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');

  protected readonly busca = signal('');
  protected readonly ativo = signal(0);

  private readonly fixos = computed<Comando[]>(() => {
    const proxima = this.progresso.proximaAula();
    const acoes: Comando[] = [];
    if (proxima) {
      acoes.push(
        this.cmd(
          'Ações',
          this.progresso.comecou() ? 'Continuar de onde parei' : 'Começar o curso',
          proxima.aula.titulo,
          () => this.ir(['/aula', proxima.aula.id]),
        ),
      );
    }
    acoes.push(
      this.cmd(
        'Ações',
        this.tema.tema() === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro',
        undefined,
        () => this.tema.alternarTema(),
      ),
    );
    return [
      ...acoes,
      this.cmd('Páginas', 'Início', undefined, () => this.ir(['/'])),
      this.cmd(
        'Páginas',
        'Módulos',
        `${this.curso.modulos.length} módulos, ${this.curso.totalAulas} aulas`,
        () => this.ir(['/modulos']),
      ),
      this.cmd('Páginas', 'Ferramentas', `${FERRAMENTAS.length} ferramentas`, () =>
        this.ir(['/ferramentas']),
      ),
      this.cmd('Páginas', 'Glossário', 'Termos técnicos explicados', () => this.ir(['/glossario'])),
    ];
  });

  private readonly conteudo = computed<Comando[]>(() => [
    ...this.curso.modulos.map((m) =>
      this.cmd('Módulos', `${doisDigitos(m.id)} · ${m.titulo}`, `${m.aulas.length} aulas`, () =>
        this.ir(['/modulos', m.id]),
      ),
    ),
    ...this.curso.trilha.map((t) =>
      this.cmd('Aulas', t.aula.titulo, `Módulo ${t.modulo.id} · aula ${t.numero}`, () =>
        this.ir(['/aula', t.aula.id]),
      ),
    ),
    ...this.glossario
      .termos()
      .map((t) =>
        this.cmd('Glossário', t.termo, t.definicao, () => this.ir(['/glossario'], t.termo)),
      ),
    ...FERRAMENTAS.map((f) =>
      this.cmd('Ferramentas', f.nome, f.descricao, () => {
        window.open(f.link, '_blank', 'noopener,noreferrer');
      }),
    ),
  ]);

  /** Sem busca: atalhos fixos. Com busca: o que começa com o termo vem antes do que só contém */
  protected readonly resultados = computed<Comando[]>(() => {
    const termo = normalizar(this.busca());
    if (!termo) return this.fixos();
    const todos = [...this.fixos(), ...this.conteudo()];
    const comeca = todos.filter((c) => normalizar(c.rotulo).startsWith(termo));
    const contem = todos.filter((c) => !comeca.includes(c) && c.chave.includes(termo));
    return [...comeca, ...contem].slice(0, LIMITE);
  });

  constructor() {
    // Mantém o <dialog> em sincronia com o signal (o botão "Buscar" do cabeçalho só muda o signal)
    effect(() => this.sincronizar(this.paleta.aberta()));
  }

  private sincronizar(aberta: boolean) {
    const dialogo = this.dialogo().nativeElement;
    if (aberta && !dialogo.open) {
      this.busca.set('');
      this.ativo.set(0);
      dialogo.showModal();
      this.campo().nativeElement.focus();
    } else if (!aberta && dialogo.open) {
      dialogo.close();
    }
  }

  /** Pelo teclado, abre na hora: quem digita rápido logo após o Ctrl+K não perde letras */
  private alternarAgora(aberta: boolean) {
    this.paleta.aberta.set(aberta);
    this.sincronizar(aberta);
  }

  /** Ctrl+K (ou ⌘K) abre/fecha; "/" abre, a não ser que a pessoa esteja digitando */
  protected atalho(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.alternarAgora(!this.paleta.aberta());
      return;
    }
    const alvo = e.target as HTMLElement | null;
    const digitando = alvo?.closest('input, textarea, select, [contenteditable="true"]');
    if (e.key === '/' && !digitando && !this.paleta.aberta()) {
      e.preventDefault();
      this.alternarAgora(true);
    }
  }

  protected digitar(valor: string) {
    this.busca.set(valor);
    this.ativo.set(0);
  }

  protected teclas(e: KeyboardEvent) {
    const total = this.resultados().length;
    if (!total) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const passo = e.key === 'ArrowDown' ? 1 : -1;
      this.ativo.update((i) => (i + passo + total) % total);
      document.getElementById(this.idOpcao(this.ativo()))?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      this.executar(this.resultados()[this.ativo()]);
    }
  }

  protected executar(comando: Comando | undefined) {
    if (!comando) return;
    this.paleta.aberta.set(false);
    comando.executar();
  }

  /** Clique no fundo escurecido (fora da caixa) fecha */
  protected cliqueNoFundo(e: MouseEvent) {
    if (e.target === this.dialogo().nativeElement) this.paleta.aberta.set(false);
  }

  protected idOpcao(i: number) {
    return `paleta-opcao-${i}`;
  }

  /** Mostra o nome do grupo só na primeira opção de cada grupo */
  protected iniciaGrupo(i: number): boolean {
    const lista = this.resultados();
    return i === 0 || lista[i - 1].grupo !== lista[i].grupo;
  }

  private cmd(
    grupo: Grupo,
    rotulo: string,
    detalhe: string | undefined,
    executar: () => void,
  ): Comando {
    return { grupo, rotulo, detalhe, chave: normalizar(`${rotulo} ${detalhe ?? ''}`), executar };
  }

  private ir(caminho: string[], q?: string) {
    this.router.navigate(caminho, q ? { queryParams: { q } } : {});
  }
}
