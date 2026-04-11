import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface TermoGlossario {
  termo: string;
  definicao: string;
}

@Injectable({
  providedIn: 'root'
})
export class GlossarioService {
  private http = inject(HttpClient);
  private _termos = signal<TermoGlossario[]>([]);

  constructor() {
    this.loadTermos();
  }

  private async loadTermos() {
    try {
      // O arquivo DEVE estar em src/assets/
      const data = await firstValueFrom(this.http.get<TermoGlossario[]>('/assets/glossario.json'));
      if (data) {
        const sorted = [...data].sort((a, b) => a.termo.localeCompare(b.termo));
        this._termos.set(sorted);
      }
    } catch (error) {
      console.error('Erro ao carregar termos do glossário:', error);
      this._termos.set([]);
    }
  }

  // Signal computado para expor a lista de termos
  dados = computed(() => this._termos());

  getTermo(termo: string): TermoGlossario | undefined {
    return this._termos().find(t => t.termo.toLowerCase() === termo.toLowerCase());
  }
}