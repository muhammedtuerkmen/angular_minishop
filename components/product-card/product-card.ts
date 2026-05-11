import {Component, input} from '@angular/core';
import {ProductViewModel} from '../../viewmodels/product.viewmodel';
import {CardModule} from 'primeng/card';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-product-card',
  imports: [CardModule, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  product = input.required<ProductViewModel>();

}
