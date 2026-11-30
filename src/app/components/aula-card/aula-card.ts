import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AulaInfo } from '../../services/curso';

@Component({
  selector: 'app-aula-card',
  imports: [RouterLink],
  templateUrl: './aula-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './aula-card.css',
})
export class AulaCard {
  public aula = input.required<AulaInfo>();
  public index = input<number>();
}
