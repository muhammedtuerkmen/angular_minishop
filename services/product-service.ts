import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductViewModel } from '../viewmodels/product.viewmodel';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly API = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ProductViewModel[]> {
    return this.http.get<Product[]>(this.API).pipe(
      map(products => products.map(p => this.mapToViewModel(p)))
    );
  }
  getById(id: number): Observable<ProductViewModel> {
    return this.http.get<Product>(`${this.API}/${id}`).pipe(
      map(p => this.mapToViewModel(p))
    );
  }
  private mapToViewModel(p: Product): ProductViewModel {
    return {
      id: p.id,
      title: p.title,
      shortTitle: p.title.length > 40 ? p.title.slice(0, 40) + '…' : p.title,
      formattedPrice: p.price.toLocaleString('de-DE', {
        style: 'currency', currency: 'EUR'
      }),
      category: p.category,
      imageUrl: p.image,
      ratingStars: p.rating
        ? '★'.repeat(Math.round(p.rating.rate)) + '☆'.repeat(5 - Math.round(p.rating.rate))
        : undefined
    };
  }
}
