import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService } from '../../services/curso';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="hero">
      <div class="content">
        <span class="badge">A Revolução do Desenvolvimento</span>
        <h1>
          Arquitetura Humana, <br />
          <span class="highlight">Construção Artificial.</span>
        </h1>
        <p>
          O Vibe Coding não é sobre programar. É sobre orquestrar. Aprenda a usar agentes de IA para
          criar aplicações profissionais do zero ao deploy.
        </p>
        <div class="actions">
          <a routerLink="/modulos" class="btn primary">Explorar Módulos</a>
          <a href="https://github.com/marcosgmrs/vibecoding" target="_blank" class="btn secondary"
            >Ver no GitHub</a
          >
        </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.css',
})
export default class HomeComponent {}
