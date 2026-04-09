import { Component, inject } from '@angular/core';
import { GlossarioService } from '../../services/glossario';

@Component({
  selector: 'app-glossario',
  imports: [],
  templateUrl: './glossario.html',
  styleUrl: './glossario.css',
})
export class Glossario {
  private glossarioService = inject(GlossarioService);
  public termos = this.glossarioService.getTermos();
}
