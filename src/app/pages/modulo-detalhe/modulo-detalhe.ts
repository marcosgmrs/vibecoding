import { Component, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CursoService, ModuloInfo } from '../../services/curso';
import { AulaCard } from '../../components/aula-card/aula-card';
import { Location } from '@angular/common';

@Component({
  selector: 'app-modulo-detalhe',
  imports: [RouterLink, AulaCard],
  templateUrl: './modulo-detalhe.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulo-detalhe.css',
})
export class ModuloDetalhe implements OnInit {
  private route = inject(ActivatedRoute);
  private cursoService = inject(CursoService);
  private location = inject(Location);

  public modulo = signal<ModuloInfo | undefined>(undefined);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.modulo.set(this.cursoService.getModulo(id));
      }
    });
  }

  voltar() {
    this.location.back();
  }
}
