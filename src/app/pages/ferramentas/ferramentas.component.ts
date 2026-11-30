import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-ferramentas',
  standalone: true,
  template: `
    <div class="container">
      <h1>Seu Cinturão de Utilidades</h1>
      <p>As ferramentas essenciais para um fluxo de Vibe Coding profissional.</p>

      <div class="tools-grid">
        <div class="tool-card">
          <h3>Google AI Studio</h3>
          <p>O playground definitivo para o Gemini Pro. Contexto gigante e gratuito.</p>
          <a href="https://aistudio.google.com/" target="_blank">Acessar →</a>
        </div>
        <div class="tool-card">
          <h3>Windsurf / Cursor</h3>
          <p>Editores que não apenas completam código, mas entendem seu projeto inteiro.</p>
          <a href="https://codeium.com/windsurf" target="_blank">Acessar →</a>
        </div>
        <div class="tool-card">
          <h3>Supabase</h3>
          <p>Backend-as-a-service com PostgreSQL, Auth e Storage em segundos.</p>
          <a href="https://supabase.com/" target="_blank">Acessar →</a>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [
    `
      .container {
        max-width: 1000px;
        margin: 4rem auto;
        padding: 0 1rem;
        color: white;
      }
      h1 {
        color: #f59e0b;
        margin-bottom: 1rem;
      }
      .tools-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 3rem;
      }
      .tool-card {
        background: #111;
        border: 1px solid #333;
        padding: 1.5rem;
        border-radius: 12px;
      }
      .tool-card h3 {
        color: #fff;
        margin-top: 0;
      }
      .tool-card a {
        color: #f59e0b;
        text-decoration: none;
        font-weight: bold;
        margin-top: 1rem;
        display: inline-block;
      }
    `,
  ],
})
export default class FerramentasComponent {}
