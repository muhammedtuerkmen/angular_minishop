import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';
import {ProductService} from '../../services/product-service';
import {CardModule} from 'primeng/card';

@Component({
  selector: 'app-product-detail',
  imports: [CardModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product = toSignal(
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.productService.getById(id);
      })
    )
  );
}
