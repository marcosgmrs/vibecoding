import { TestBed } from '@angular/core/testing';
import { GlossarioService } from './glossario';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('GlossarioService', () => {
  let service: GlossarioService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GlossarioService]
    });
    service = TestBed.inject(GlossarioService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify(); // Garante que não há requisições pendentes
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load termos from glossario.json', () => {
    const mockTermos = [
      { termo: 'API', definicao: 'Teste API' },
      { termo: 'SaaS', definicao: 'Teste SaaS' }
    ];

    // Expect a request to glossario.json
    const req = httpTestingController.expectOne('/assets/glossario.json');
    expect(req.request.method).toEqual('GET');

    // Respond with mock data
    req.flush(mockTermos);

    // Check if the service's termos signal is updated
    expect(service.getTermos()).toEqual(mockTermos.sort((a, b) => a.termo.localeCompare(b.termo)));
  });

  it('should return undefined for a non-existent termo', () => {
    const mockTermos = [{ termo: 'API', definicao: 'Teste API' }];
    const req = httpTestingController.expectOne('/assets/glossario.json');
    req.flush(mockTermos);
    expect(service.getTermo('Inexistente')).toBeUndefined();
  });
});
