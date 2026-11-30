import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AulaInfo } from '../../services/curso';

@Component({
  selector: 'app-aula-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './aula-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './aula-card.component.css',
})
export class AulaCardComponent {
  aula = input.required<AulaInfo>();
  index = input<number>();
}
