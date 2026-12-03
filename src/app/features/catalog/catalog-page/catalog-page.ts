import { Component, signal, inject, computed } from '@angular/core';
import { Rating } from '../../../shared/ui/rating/rating';
import { GamesService } from '../services/games.service';
import { GameCard } from '../components/game-card/game-card';
import { Game } from '../../../models/game.model';
import { CartService } from '../../../core/services/cart.service';
import { NewArrivals } from '../components/new-arrivals/new-arrivals';

@Component({
  selector: 'app-catalog-page',
  imports: [Rating, GameCard, NewArrivals],
  templateUrl: './catalog-page.html',
  styleUrl: './catalog-page.scss',
})
export class CatalogPage {
  query = signal('');
  minRating = signal(0);

  filteredGames = computed(() => this.games.filter(game => game.title.toLowerCase().includes(this.query().toLowerCase()) && game.rating >= this.minRating()));

  private gamesService = inject(GamesService);
  games = this.gamesService.games;

  private cart = inject(CartService);
  addToCart(game: Game) {
    this.cart.add(game);
  }

  newArrivals: Game[]=[];
  addMutable(g: Game) {
    this.newArrivals.push(g);
  }
  addImmutable(g: Game) {
    this.newArrivals = [...this.newArrivals, g];
  }
}
