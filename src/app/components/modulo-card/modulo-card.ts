import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModuloInfo } from '../../services/curso';

@Component({
  selector: 'app-modulo-card',
  imports: [RouterLink],
  templateUrl: './modulo-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulo-card.css',
})
export class ModuloCard {
  public modulo = input.required<ModuloInfo>();
}
