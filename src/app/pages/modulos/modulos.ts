import { Component, inject } from '@angular/core';
import { CursoService } from '../../services/curso';
import { ModuloCard } from '../../components/modulo-card/modulo-card';

@Component({
  selector: 'app-modulos',
  imports: [ModuloCard],
  templateUrl: './modulos.html',
  styleUrl: './modulos.css',
})
export class Modulos {
  private cursoService = inject(CursoService);
  public modulos = this.cursoService.getModulos();
}
