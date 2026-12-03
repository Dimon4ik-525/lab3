import { Injectable } from '@angular/core';
import { Game } from '../../../models/game.model';

@Injectable({
  providedIn: 'root',
})
export class GamesService {
  readonly games: Game[] = [
    { id: 1, title: 'Catan', cover: 'https://picsum.photos/seed/catan/300/200', price: 1450, players: '3–4', complexity: 3, inStock: true, rating: 5 },
    { id: 2, title: 'Carcassonne', cover: 'https://picsum.photos/seed/carcassonne/300/200', price: 990, players: '2–5', complexity: 2, inStock: true, rating: 4 },
    { id: 3, title: 'Dixit', cover: 'https://picsum.photos/seed/dixit/300/200', price: 1200, players: '3–6', complexity: 1, inStock: true, rating: 4 },
    { id: 4, title: 'Ticket to Ride', cover: 'https://picsum.photos/seed/ticket/300/200', price: 1650, players: '2–5', complexity: 2, inStock: false, rating: 5 },
    { id: 5, title: 'Pandemic', cover: 'https://picsum.photos/seed/pandemic/300/200', price: 1550, players: '2–4', complexity: 3, inStock: true, rating: 4 },
    { id: 6, title: 'Gloomhaven', cover: 'https://picsum.photos/seed/gloomhaven/300/200', price: 3900, players: '1–4', complexity: 5, inStock: true, rating: 3 },
    { id: 7, title: 'Azul', cover: 'https://picsum.photos/seed/azul/300/200', price: 1300, players: '2–4', complexity: 2, inStock: true, rating: 2 },
    { id: 8, title: 'Terraforming Mars', cover: 'https://picsum.photos/seed/mars/300/200', price: 2700, players: '1–5', complexity: 4, inStock: false, rating: 1 },
  ];
}
