import { Component, inject } from '@angular/core';
import {Icon} from '../../../shared/ui/icon/icon';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  imports: [Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  cart = inject(CartService);
  
}
