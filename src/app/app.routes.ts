import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { CursoService } from './core/curso.service';

// O título da aba vem dos próprios dados: abrir /aula/1-3 mostra o nome da aula
const tituloDaAula: ResolveFn<string> = (rota) =>
  inject(CursoService).aula(rota.paramMap.get('id') ?? '')?.aula.titulo ?? 'Aula não encontrada';

const tituloDoModulo: ResolveFn<string> = (rota) => {
  const modulo = inject(CursoService).modulo(rota.paramMap.get('id') ?? '');
  return modulo ? `Módulo ${modulo.id}: ${modulo.titulo}` : 'Módulo não encontrado';
};

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio) },
  {
    path: 'modulos',
    title: 'Módulos',
    loadComponent: () => import('./pages/modulos/modulos').then((m) => m.Modulos),
  },
  {
    path: 'modulos/:id',
    title: tituloDoModulo,
    loadComponent: () => import('./pages/modulo/modulo').then((m) => m.ModuloPagina),
  },
  {
    path: 'aula/:id',
    title: tituloDaAula,
    loadComponent: () => import('./pages/aula/aula').then((m) => m.AulaPagina),
  },
  {
    path: 'ferramentas',
    title: 'Ferramentas',
    loadComponent: () => import('./pages/ferramentas/ferramentas').then((m) => m.Ferramentas),
  },
  {
    path: 'glossario',
    title: 'Glossário',
    loadComponent: () => import('./pages/glossario/glossario').then((m) => m.Glossario),
  },

  // Endereço antigo dos módulos (/modulo/modulo-1): links já compartilhados continuam funcionando
  {
    path: 'modulo/:id',
    redirectTo: ({ params }) => `/modulos/${params['id'].replace('modulo-', '')}`,
  },

  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () =>
      import('./pages/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
