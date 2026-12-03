import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import {Game} from '../../../../models/game.model';

@Component({
  selector: 'app-new-arrivals',
  imports: [],
  templateUrl: './new-arrivals.html',
  styleUrl: './new-arrivals.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NewArrivals {
  games = input<Game[]>([]);
}
