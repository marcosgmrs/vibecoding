import { Component, inject, signal, OnInit, effect } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CursoService, AulaInfo } from '../../services/curso';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-aula',
  imports: [RouterLink],
  templateUrl: './aula.html',
  styleUrl: './aula.css',
})
export class Aula implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cursoService = inject(CursoService);
  private sanitizer = inject(DomSanitizer);
  
  public aula = signal<AulaInfo | undefined>(undefined);
  public prevAula = signal<string | null>(null);
  public nextAula = signal<string | null>(null);
  public safeContent = signal<SafeHtml | null>(null);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadAula(id);
      }
    });
  }

  loadAula(id: string) {
    const aulaInfo = this.cursoService.getAula(id);
    this.aula.set(aulaInfo);
    
    if (aulaInfo) {
      this.prevAula.set(this.cursoService.getAulaAnterior(id));
      this.nextAula.set(this.cursoService.getProximaAula(id));
      
      if (aulaInfo.conteudo) {
        this.safeContent.set(this.sanitizer.bypassSecurityTrustHtml(aulaInfo.conteudo));
      } else {
        this.safeContent.set(null);
      }
    }
  }

  navegar(id: string | null) {
    if (id) {
      this.router.navigate(['/aula', id]);
    }
  }
}
