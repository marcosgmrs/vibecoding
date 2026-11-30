import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { GlossarioService, TermoGlossario } from '../../services/glossario.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-glossario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './glossario.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './glossario.css',
})
export class Glossario {
  private glossarioService = inject(GlossarioService);

  // Signal para o campo de busca
  public busca = signal('');

  // Mecânica de filtro reativo
  public termosFiltrados = computed(() => {
    const termoBusca = this.busca().toLowerCase();
    const listaOriginal = this.glossarioService.dados();

    // Tipagem explícita (t: TermoGlossario) resolve o erro TS7006
    return listaOriginal.filter(
      (t: TermoGlossario) =>
        t.termo.toLowerCase().includes(termoBusca) ||
        t.definicao.toLowerCase().includes(termoBusca),
    );
  });
}
