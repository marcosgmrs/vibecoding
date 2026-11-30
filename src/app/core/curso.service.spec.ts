import { TestBed } from '@angular/core/testing';
import { CursoService, doisDigitos } from './curso.service';
import { ancora, normalizar } from './glossario.service';
import { limparPrompt } from '../components/prompt/prompt';

describe('CursoService', () => {
  it('liga as aulas em sequência, atravessando os módulos', () => {
    const curso = TestBed.inject(CursoService);
    const ultimaDoModulo1 = curso.modulo('1')!.aulas.at(-1)!;
    const item = curso.aula(ultimaDoModulo1.id)!;
    expect(item.proxima?.id).toBe('2-1');
    expect(curso.aula('2-1')!.anterior?.id).toBe(ultimaDoModulo1.id);
    expect(curso.aula('1-1')!.anterior).toBeUndefined();
  });

  it('informa módulo e posição da aula', () => {
    const item = TestBed.inject(CursoService).aula('4-2')!;
    expect(item.modulo.id).toBe('4');
    expect(item.numero).toBe(2);
  });

  it('devolve undefined para ids que não existem', () => {
    const curso = TestBed.inject(CursoService);
    expect(curso.aula('99-1')).toBeUndefined();
    expect(curso.modulo('99')).toBeUndefined();
  });
});

describe('utilitários de texto', () => {
  it('doisDigitos', () => {
    expect(doisDigitos('1')).toBe('01');
    expect(doisDigitos(12)).toBe('12');
  });

  it('normalizar ignora acentos e maiúsculas', () => {
    expect(normalizar('  Domínio ')).toBe('dominio');
    expect(normalizar('AUTENTICAÇÃO')).toBe('autenticacao');
  });

  it('ancora gera ids estáveis', () => {
    expect(ancora('HTTPS / SSL')).toBe('https-ssl');
    expect(ancora('Make / Integromat')).toBe('make-integromat');
  });

  it('limparPrompt tira o "Peça à IA" e as aspas', () => {
    expect(limparPrompt('Peça à IA: "Explique signals."')).toBe('Explique signals.');
    expect(limparPrompt('Texto livre')).toBe('Texto livre');
  });
});
