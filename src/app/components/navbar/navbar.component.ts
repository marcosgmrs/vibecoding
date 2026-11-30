import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="logo" routerLink="/"><span class="vibe">Vibe</span>Coding</div>
      <div class="links">
        <a routerLink="/modulos" routerLinkActive="active">Módulos</a>
        <a routerLink="/ferramentas" routerLinkActive="active">Ferramentas</a>
        <a routerLink="/glossario" routerLinkActive="active">Glossário</a>
      </div>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {}
