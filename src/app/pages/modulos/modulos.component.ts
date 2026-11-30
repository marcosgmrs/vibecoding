import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CursoService } from '../../services/curso';
import { ModuloCardComponent } from '../../components/modulo-card/modulo-card.component';

@Component({
  selector: 'app-modulos',
  standalone: true,
  imports: [ModuloCardComponent],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Módulos do Curso</h1>
        <p>Siga a trilha do Vibe Coding e transforme suas ideias em software.</p>
      </header>

      @if (cursoService.modulosResource.isLoading()) {
        <div class="grid">
          @for (i of [1, 2, 3, 4]; track i) {
            <div class="skeleton-card"></div>
          }
        </div>
      } @else {
        <div class="grid">
          @for (modulo of cursoService.modulosResource.value(); track modulo.id) {
            <app-modulo-card [modulo]="modulo" />
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .container {
        max-width: 1200px;
        margin: 4rem auto;
        padding: 0 1rem;
      }
      .page-header {
        margin-bottom: 3rem;
        text-align: center;
      }
      h1 {
        color: #fff;
        font-size: 2.5rem;
        margin-bottom: 1rem;
      }
      p {
        color: #999;
        font-size: 1.1rem;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 2rem;
      }

      .skeleton-card {
        height: 200px;
        background: #1a1a1a;
        border-radius: 12px;
        border: 1px solid #333;
        animation: pulse 1.5s infinite ease-in-out;
      }

      @keyframes pulse {
        0% {
          opacity: 0.6;
        }
        50% {
          opacity: 0.3;
        }
        100% {
          opacity: 0.6;
        }
      }
    `,
  ],
})
export default class ModulosComponent {
  public cursoService = inject(CursoService);
}
