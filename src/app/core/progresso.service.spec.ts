import { TestBed } from '@angular/core/testing';
import { ProgressoService } from './progresso.service';
import { CursoService } from './curso.service';

describe('ProgressoService', () => {
  beforeEach(() => localStorage.clear());

  it('começa sem nada concluído e aponta a primeira aula', () => {
    const progresso = TestBed.inject(ProgressoService);
    expect(progresso.totalConcluidas()).toBe(0);
    expect(progresso.comecou()).toBe(false);
    expect(progresso.proximaAula()?.aula.id).toBe('1-1');
  });

  it('marca, desmarca e lembra no navegador', () => {
    const progresso = TestBed.inject(ProgressoService);
    expect(progresso.alternar('1-1')).toBe(true);
    expect(progresso.concluida('1-1')).toBe(true);
    expect(progresso.proximaAula()?.aula.id).toBe('1-2');
    expect(JSON.parse(localStorage.getItem('vibecoding.progresso')!)).toEqual(['1-1']);

    expect(progresso.alternar('1-1')).toBe(false);
    expect(progresso.concluida('1-1')).toBe(false);
  });

  it('sabe quando o módulo inteiro foi concluído', () => {
    const progresso = TestBed.inject(ProgressoService);
    const modulo = TestBed.inject(CursoService).modulo('1')!;
    modulo.aulas.forEach((a) => progresso.alternar(a.id));
    expect(progresso.moduloCompleto(modulo)).toBe(true);
    expect(progresso.feitasNoModulo(modulo)).toBe(modulo.aulas.length);
  });

  it('migra o progresso salvo na chave antiga, sem perder nada', () => {
    localStorage.setItem('vibe-coding-progress', JSON.stringify(['1-1', '1-2']));
    const progresso = TestBed.inject(ProgressoService);
    expect(progresso.totalConcluidas()).toBe(2);
    expect(localStorage.getItem('vibe-coding-progress')).toBeNull();
    expect(JSON.parse(localStorage.getItem('vibecoding.progresso')!)).toEqual(['1-1', '1-2']);
  });

  it('ignora lixo no localStorage', () => {
    localStorage.setItem('vibecoding.progresso', '{quebrado');
    expect(TestBed.inject(ProgressoService).totalConcluidas()).toBe(0);
  });
});
