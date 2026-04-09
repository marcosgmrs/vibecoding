import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CursoService, AulaInfo } from '../../services/curso';
import { Location } from '@angular/common';

@Component({
  selector: 'app-aula',
  imports: [RouterLink],
  templateUrl: './aula.html',
  styleUrl: './aula.css',
})
export class Aula implements OnInit {
  private route = inject(ActivatedRoute);
  private cursoService = inject(CursoService);
  private location = inject(Location);
  
  public aula = signal<AulaInfo | undefined>(undefined);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.aula.set(this.cursoService.getAula(id));
      }
    });
  }

  voltar() {
    this.location.back();
  }
}
