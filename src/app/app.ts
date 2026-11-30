import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SITE } from './site.config';
import { TemaService } from './core/tema.service';
import { Acessibilidade } from './layout/acessibilidade/acessibilidade';
import { Paleta, PaletaService } from './layout/paleta/paleta';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Acessibilidade, Paleta],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly site = SITE;
  protected readonly tema = inject(TemaService);
  protected readonly paleta = inject(PaletaService);

  // Com <base href="/">, um href="#conteudo" levaria para a home; então o foco vai direto pro <main>
  protected pularParaConteudo(evento: Event) {
    evento.preventDefault();
    document.getElementById('conteudo')?.focus();
  }
}
