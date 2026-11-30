import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { CursoService } from '../../services/curso';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (crumbs().length > 0) {
      <nav class="breadcrumbs-nav">
        <a routerLink="/" class="crumb-item">Home</a>
        @for (crumb of crumbs(); track crumb.url) {
          <span class="separator">/</span>
          <a [routerLink]="crumb.url" class="crumb-item" [class.active]="$last">
            {{ crumb.label }}
          </a>
        }
      </nav>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './breadcrumbs.component.css',
})
export class BreadcrumbsComponent {
  private router = inject(Router);
  private cursoService = inject(CursoService);

  private routeEvent = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects || this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  crumbs = computed(() => {
    const url = this.routeEvent();
    if (!url || url === '/') return [];

    const segments = url.split('/').filter((s) => s !== '');
    const breadcrumbs: { label: string; url: string }[] = [];
    let currentUrl = '';

    segments.forEach((segment, index) => {
      currentUrl += `/${segment}`;
      let label = segment.charAt(0).toUpperCase() + segment.slice(1);

      // Tradução de IDs técnicos para Títulos reais do CursoService
      if (segment.startsWith('modulo-')) {
        const mod = this.cursoService.getModulo(segment);
        if (mod) label = mod.titulo;
      } else if (index > 0 && segments[index - 1] === 'aula') {
        const aula = this.cursoService.getAula(segment);
        if (aula) label = aula.titulo;
      } else if (segment === 'modulos') {
        label = 'Trilha de Módulos';
      }

      breadcrumbs.push({ label, url: currentUrl });
    });
    return breadcrumbs;
  });
}
