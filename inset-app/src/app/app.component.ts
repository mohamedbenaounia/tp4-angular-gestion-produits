import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header><nav class="container d-flex align-items-center gap-3 py-3">
      <strong class="me-auto fs-4"><i class="bi bi-boxes"></i> Inset</strong>
      <a routerLink="/home" routerLinkActive="active">Accueil</a>
      <a routerLink="/products" routerLinkActive="active">Produits</a>
    </nav></header>
    <main class="container py-5"><router-outlet /></main>`
})
export class AppComponent {}
