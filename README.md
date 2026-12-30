# TP 4 · Gestion de produits avec Angular 19

**Mohamed Benaounia** · Mundiapolis · Architecture JEE et Java avancé  
Encadrant · Pr. Mohamed Youssfi · [Démonstration du cours](https://www.youtube.com/watch?v=7cy5MMkoMTo)

L'application permet de consulter un catalogue, d'ajouter un article, de le sélectionner et de le supprimer. Le champ de recherche filtre les noms à chaque frappe, sans requête supplémentaire.

## Démarrage

Installer Java 21, Maven 3.9 et Node.js 22 avec npm. Ouvrir deux terminaux à la racine du dépôt.

**1. Démarrer l’API Spring Boot**

```bash
cd backend
mvn spring-boot:run
```

Vérifier que [la liste JSON](http://localhost:8083/products) contient trois produits. Le serveur conserve les données en mémoire. Un redémarrage rétablit le catalogue initial.

**2. Démarrer Angular**

```bash
cd inset-app
npm install
npm start
```

Ouvrir [l’accueil](http://localhost:4200/home), puis cliquer sur **Produits**. Utiliser le nom d’hôte `localhost` et le port 4200 car le contrôleur autorise précisément cette origine.

## Parcours de vérification

1. Vérifier les prix en euros et les deux badges verts du catalogue initial.
2. Ajouter un clavier à 45,90 €. Un nom vide ou un prix négatif empêche l’ajout.
3. Saisir `CLAV` dans la recherche. Seul le clavier reste visible.
4. Cliquer sur son badge puis actualiser la page. La sélection reste enregistrée côté serveur.
5. Annuler une suppression, puis la confirmer. Vérifier que le clavier disparaît.
6. Arrêter le serveur et recharger la page. Redémarrer le serveur puis cliquer sur **Actualiser** dans le message d’erreur.

## Organisation

- `inset-app/src/app/app.routes.ts` redirige la racine vers `/home`. Les composants standalone utilisent RouterLink et RouterOutlet.
- `products/products.component.html` utilise Bootstrap 5, Bootstrap Icons, ngModel et les blocs `@if`, `@else`, `@for` et `@empty`.
- `services/product.service.ts` centralise les requêtes HttpClient. Le composant s’abonne aux Observables RxJS et recharge les données après chaque modification.
- `backend/src/main/java/ma/mundia/ProductRestController.java` valide les entrées et attribue les identifiants. La configuration CORS permet au navigateur de vérifier les autorisations avec OPTIONS avant un PATCH ou un DELETE.

| Méthode | Chemin | Résultat |
| --- | --- | --- |
| GET | `/products` | Liste des produits |
| POST | `/products` | Création avec `{"name":"Clavier","price":45.90,"selected":false}` |
| PATCH | `/products/{id}` | Mise à jour avec `{"selected":true}` |
| DELETE | `/products/{id}` | Suppression avec réponse 204 |

## Tests et compilation

Depuis la racine, exécuter `mvn -f backend/pom.xml test` pour tester le cycle de vie d’un produit, la validation et CORS avec MockMvc. Dans `inset-app`, après installation, exécuter `npm run build` pour compiler le client. Le workflow GitHub Actions automatise ces deux contrôles.
