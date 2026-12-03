import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../../models/cart-item.model';
import { Game } from '../../models/game.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly _items = signal<CartItem[]>([]);
  readonly items = this._items.asReadonly();

  readonly count = computed(() => this._items().reduce((sum, item) => sum + item.quantity, 0));
  readonly total = computed(() => this._items().reduce((sum, item) => sum + item.game.price * item.quantity, 0));

  add(game: Game) {
    this._items.update((items) => {
      const existing = items.find((item) => item.game.id === game.id);
      if (existing) {
        return items.map((item) =>
          item.game.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...items, { game, quantity: 1 }];
      }
    });
  }
}
