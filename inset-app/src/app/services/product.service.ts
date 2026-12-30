import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  selected: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8083/products';

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  addProduct(data: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.url, data);
  }

  toggleSelection(p: Product): Observable<Product> {
    return this.http.patch<Product>(this.url + '/' + p.id, { selected: !p.selected });
  }

  deleteProduct(p: Product): Observable<void> {
    return this.http.delete<void>(this.url + '/' + p.id);
  }
}
