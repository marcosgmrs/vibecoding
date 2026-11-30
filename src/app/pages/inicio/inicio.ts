import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { ProgressoService } from '../../core/progresso.service';
import { FERRAMENTAS } from '../../dados/ferramentas.data';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  protected readonly curso = inject(CursoService);
  protected readonly progresso = inject(ProgressoService);
  protected readonly site = SITE;
  protected readonly doisDigitos = doisDigitos;
  protected readonly totalFerramentas = FERRAMENTAS.length;
  protected readonly primeiraAula = this.curso.trilha[0].aula;

  /** Bastidores: o que realmente constrói e mantém este site */
  protected readonly bastidores = [
    { nome: 'Angular 22', papel: 'signals, rotas com lazy loading, sem zone.js' },
    { nome: 'Claude Code', papel: 'agente que edita, testa e faz commits; eu reviso cada diff' },
    { nome: 'Vitest', papel: 'testes do “contrato” do conteúdo: aulas, links e glossário' },
    { nome: 'GitHub Actions', papel: 'build e testes a cada push; links conferidos toda semana' },
    { nome: 'Vercel', papel: 'publicação, cabeçalhos de segurança e o middleware das prévias' },
  ];
}
