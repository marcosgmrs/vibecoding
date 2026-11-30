import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CursoService } from '../../services/curso';
import { ModuloCard } from '../../components/modulo-card/modulo-card';

@Component({
  selector: 'app-modulos',
  imports: [ModuloCard],
  templateUrl: './modulos.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulos.css',
})
export class Modulos {
  private cursoService = inject(CursoService);
  public modulos = this.cursoService.getModulos();
}
