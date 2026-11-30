import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-congratulations-modal',
  standalone: true,
  template: `
    <div class="modal-overlay" (click)="close.emit()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="emoji">🎉</div>
        <h2>Parabéns!</h2>
        <p>Você concluiu 100% do módulo:</p>
        <div class="modulo-badge">{{ moduloTitulo() }}</div>
        <p class="message">
          Você está um passo mais próximo de dominar o Vibe Coding. Continue assim!
        </p>
        <button class="btn-close" (click)="close.emit()">Continuar Jornada</button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './congratulations.component.css',
})
export class CongratulationsComponent {
  moduloTitulo = input.required<string>();
  close = output();
}
