import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';
import { Game } from '../../../../models/game.model';
import { Rating } from '../../../../shared/ui/rating/rating';

@Component({
  selector: 'app-game-card',
  imports: [Rating],
  templateUrl: './game-card.html',
  styleUrl: './game-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameCard {
  game = input.required<Game>();
  addToCart = output<Game>();

  onAddToCart() {
    this.addToCart.emit(this.game());
  }

  formatPrice(){
    return this.game().price + ' грн';
  }

  priceLabel = computed(() => { return this.game().price + ' грн'; });
}
