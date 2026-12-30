import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable, finalize } from 'rxjs';
import { Product, ProductService } from '../services/product.service';

@Component({
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  private service = inject(ProductService);
  products: Product[] = [];
  query = '';
  name = '';
  price: number | null = null;
  selected = false;
  busy = false;
  error = '';

  ngOnInit() { this.getProducts(); }

  get filtered() {
    const term = this.query.trim().toLowerCase();
    return this.products.filter(p => p.name.toLowerCase().includes(term));
  }

  get valid() {
    return this.name.trim().length > 0 && this.price !== null &&
      this.price > 0 && this.price < 100000000 && /^\d+(\.\d{1,2})?$/.test(String(this.price));
  }

  getProducts() {
    this.busy = true;
    this.error = '';
    this.service.getAllProducts().pipe(finalize(() => this.busy = false)).subscribe({
      next: data => this.products = data,
      error: () => this.error = 'Catalogue indisponible. Vérifiez que le serveur est lancé sur le port 8083.'
    });
  }

  private save(request: Observable<unknown>, done?: () => void) {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    request.subscribe({
      next: () => {
        done?.();
        this.getProducts();
      },
      error: () => {
        this.busy = false;
        this.error = 'Modification impossible. Actualisez le catalogue et réessayez.';
      }
    });
  }

  add(form: NgForm) {
    if (!this.valid || form.invalid || this.price === null) return;
    this.save(this.service.addProduct({
      name: this.name.trim(), price: this.price, selected: this.selected
    }), () => {
      this.query = '';
      form.resetForm({ name: '', price: null, selected: false });
    });
  }

  toggle(p: Product) { this.save(this.service.toggleSelection(p)); }

  handleDelete(p: Product) {
    if (confirm('Supprimer « ' + p.name + ' » ?')) this.save(this.service.deleteProduct(p));
  }
}
