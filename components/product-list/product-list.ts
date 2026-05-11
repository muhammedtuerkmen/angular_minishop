import {Component, computed, inject, signal} from '@angular/core';
import {ProductService} from '../../services/product-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {ProductCard} from '../product-card/product-card';
import {FormsModule} from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-product-list',
  imports: [
    ProductCard,
    FormsModule,
    DropdownModule,
    SkeletonModule
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {

  private productService = inject(ProductService);

  products = toSignal(this.productService.getAll());
  selectedCategory = signal<string | null>(null);
  categories = computed(() => {
    const products = this.products() ?? [];
    return [...new Set(products.map(p => p.category))];
  });
  filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    return (this.products() ?? []).filter(p =>
      cat ? p.category === cat : true
    );
  });
}
