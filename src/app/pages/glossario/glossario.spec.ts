import { ComponentFixture, TestBed } from '@angular/core/testing';
import GlossarioComponent from './glossario.component';
import { GlossarioService } from '../../services/glossario.service';

describe('Glossario', () => {
  let component: GlossarioComponent;
  let fixture: ComponentFixture<GlossarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlossarioComponent],
      providers: [GlossarioService]
    }).compileComponents();

    fixture = TestBed.createComponent(GlossarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve filtrar os termos corretamente ao digitar', () => {
    // Simula a digitação de "SaaS"
    component.searchTerm.set('SaaS');
    
    const resultados = component.filteredTermos();
    expect(resultados.length).toBe(1);
    expect(resultados[0].termo).toBe('SaaS');
  });

  it('deve retornar vazio ao buscar um termo inexistente', () => {
    component.searchTerm.set('TermoInexistenteXYZ');
    expect(component.filteredTermos().length).toBe(0);
  });
});
