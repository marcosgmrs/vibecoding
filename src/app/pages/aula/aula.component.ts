import {
  Component,
  inject,
  input,
  computed,
  signal,
  effect,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Necessário para o Control Flow em alguns casos, mas já está implícito no standalone
import { CursoService, AulaInfo, ModuloInfo } from '../../services/curso';
import { CongratulationsComponent } from '../../components/congratulations/congratulations.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-aula',
  standalone: true,
  imports: [RouterLink, CongratulationsComponent, CommonModule],
  template: `
    @if (showCongratulations()) {
      <app-congratulations-modal
        [moduloTitulo]="modulo()?.titulo ?? ''"
        (close)="showCongratulations.set(false)"
      />
    }

    @if (cursoService.modulosResource.isLoading()) {
      <div class="skeleton-view">
        <div class="skeleton-back"></div>
        <div class="skeleton-title"></div>
        <div class="skeleton-content"></div>
        <div class="skeleton-content"></div>
        <div class="skeleton-content short"></div>
      </div>
    } @else if (aula()) {
      <article class="aula-view">
        <header class="aula-header">
          <div class="header-top">
            <a routerLink="/modulos" class="back-btn">← Voltar aos Módulos</a>
          </div>
          <h1>{{ aula()?.titulo }}</h1>
        </header>

        <div class="completion-bar">
          <button (click)="toggleCompletion()" [class.completed]="cursoService.isCompleted(id())()">
            {{ cursoService.isCompleted(id())() ? '✓ Aula Concluída' : 'Marcar como concluída' }}
          </button>
        </div>

        <section
          class="aula-content"
          [innerHTML]="$safeNavigationMigration(aula()?.conteudo)"
        ></section>

        @if (aula()?.aiTip) {
          <div class="ai-tip-card fixed-tip">
            <h3>💡 Dica da IA</h3>
            <p>{{ aula()?.aiTip }}</p>
          </div>
        }

        <footer class="aula-nav">
          <div class="nav-buttons">
            @if (anterior()) {
              <a [routerLink]="['/aula', anterior()]" class="nav-btn">
                <span class="icon">←</span> Anterior
              </a>
            } @else {
              <div class="spacer"></div>
            }

            <a
              [routerLink]="['/modulo', $safeNavigationMigration(modulo()?.id)]"
              class="nav-btn secondary"
            >
              Voltar ao Módulo
            </a>

            @if (proxima()) {
              <a [routerLink]="['/aula', proxima()]" class="nav-btn primary">
                Próxima Aula <span class="icon">→</span>
              </a>
            } @else {
              <div class="spacer"></div>
            }
          </div>
        </footer>
      </article>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './aula.component.css',
})
export class AulaComponent {
  public cursoService = inject(CursoService);
  id = input.required<string>(); // Vinculado ao param da rota
  showCongratulations = signal(false);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  constructor() {
    // Efeito para atualizar o título e meta tags da página
    effect(() => {
      const aulaAtual = this.aula();
      if (aulaAtual) {
        const pageTitle = `${aulaAtual.titulo} | Vibe Coding`;
        this.titleService.setTitle(pageTitle);

        const description =
          aulaAtual.conteudo?.replace(/<[^>]*>/g, '').substring(0, 160) + '...' ||
          'Aprenda Vibe Coding com esta aula detalhada.';
        this.metaService.updateTag({ name: 'description', content: description });
        this.metaService.updateTag({ property: 'og:title', content: pageTitle });
        this.metaService.updateTag({ property: 'og:description', content: description });
        this.metaService.updateTag({ property: 'og:url', content: window.location.href });
      }
    });
  }

  modulo = computed(() => {
    const idAula = this.id();
    return this.cursoService.modulosResource
      .value()
      ?.find((m) => m.aulas.some((a) => a.id === idAula));
  });

  toggleCompletion() {
    const aulaId = this.id();
    const wasCompleted = this.cursoService.isCompleted(aulaId)();

    this.cursoService.toggleLessonCompletion(aulaId);

    // Se acabou de marcar como concluído, verifica se o módulo fechou 100%
    if (!wasCompleted) {
      const currentModulo = this.modulo();
      if (currentModulo) {
        const allDone = currentModulo.aulas.every((a) => this.cursoService.isCompleted(a.id)());
        if (allDone) this.showCongratulations.set(true);
      }
    }
  }

  // Dados derivados do Resource
  private flatAulas = computed(() => {
    const modulos = this.cursoService.modulosResource.value(); // modulos agora é ModuloInfo[] | undefined
    return modulos?.flatMap((m: ModuloInfo) => m.aulas) ?? []; // Tipagem explícita para 'm'
  });

  aula = computed(() => this.flatAulas().find((a) => a.id === this.id()));

  proxima = computed(() => {
    const aulas = this.flatAulas();
    const idx = aulas.findIndex((a: AulaInfo) => a.id === this.id()); // Tipagem explícita para 'a'
    return idx >= 0 && idx < aulas.length - 1 ? aulas[idx + 1].id : null;
  });

  anterior = computed(() => {
    const aulas = this.flatAulas();
    const idx = aulas.findIndex((a: AulaInfo) => a.id === this.id()); // Tipagem explícita para 'a'
    return idx > 0 ? aulas[idx - 1].id : null;
  });
}
