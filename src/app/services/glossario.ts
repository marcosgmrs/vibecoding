import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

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
      const data = await this.http.get<TermoGlossario[]>('/assets/glossario.json').toPromise();
      this._termos.set(data ? data.sort((a, b) => a.termo.localeCompare(b.termo)) : []);
    } catch (error) {
      console.error('Erro ao carregar termos do glossário:', error);
      this._termos.set([]); // Garante que o signal não fique indefinido em caso de erro
    }
  }

  getTermos = computed(() => this._termos());

  getTermo(termo: string): TermoGlossario | undefined {
    return this._termos().find(t => t.termo.toLowerCase() === termo.toLowerCase());
  }
}
