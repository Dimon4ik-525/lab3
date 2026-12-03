import { Component, input, model, ChangeDetectionStrategy } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-rating',
  imports: [Icon],
  templateUrl: './rating.html',
  styleUrls: ['./rating.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Rating {
  value = model(0);
  readonly = input(false);
  protected stars = [1, 2, 3, 4, 5];

  rate(v: number) {
    if (!this.readonly()) this.value.set(v);
  }
}
