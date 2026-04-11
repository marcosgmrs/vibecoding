import { TestBed } from '@angular/core/testing';
import { CursoService } from './curso';

describe('Curso', () => {
  let service: CursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CursoService);
    localStorage.clear(); // Limpa o progresso antes de cada teste
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve alternar o status de conclusão de uma aula', () => {
    const aulaId = '1-1';
    
    // Inicialmente não concluída
    expect(service.isCompleted(aulaId)()).toBeFalsy();
    
    // Marcar como concluída
    service.toggleLessonCompletion(aulaId);
    expect(service.isCompleted(aulaId)()).toBeTruthy();
    
    // Desmarcar
    service.toggleLessonCompletion(aulaId);
    expect(service.isCompleted(aulaId)()).toBeFalsy();
  });

  it('deve persistir o progresso no LocalStorage', () => {
    const aulaId = '2-1';
    service.toggleLessonCompletion(aulaId);
    
    const storedData = localStorage.getItem('vibe-coding-progress');
    expect(storedData).toContain(aulaId);
  });

  it('deve identificar corretamente a próxima aula', () => {
    const aulaAtual = '1-1';
    const proxima = service.getProximaAula(aulaAtual);
    
    // De acordo com o curso.ts, após 1-1 vem 1-2
    expect(proxima).toBe('1-2');
  });
});
