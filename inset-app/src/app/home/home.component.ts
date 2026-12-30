import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero p-4 p-md-5 rounded-4">
      <div class="eyebrow">GESTION DE PRODUITS</div>
      <h1 class="display-4 fw-bold my-4">Votre catalogue</h1>
      <p>Consultez les prix, ajoutez un article ou modifiez votre sélection.</p>
      <a class="btn btn-light mt-3" routerLink="/products">
        Voir les produits <i class="bi bi-arrow-right ms-2"></i>
      </a>
    </section>`
})
export class HomeComponent {}
