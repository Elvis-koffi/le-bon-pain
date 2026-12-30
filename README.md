# Boulangerie Le Bon Pain

Site web vitrine et de commande réalisé dans le cadre de l'examen pratique front-end.

## Lien du site en ligne
* **GitHub Pages** : `https://Elvis-Koffi.github.io/le-bon-pain/`
* **Dépôt GitHub** : `https://github.com/Elvis-Koffi/le-bon-pain` 

## Structure du projet

```text
le-bon-pain/
├── index.html      # Page d'accueil
├── produits.html   # Catalogue dynamique avec recherche, filtres et tri
├── commande.html   # Formulaire de commande avec génération du lien WhatsApp
├── tests.html      # Page de tests unitaires (console.assert)
├── style.css       # Feuille de style unique partagée par les trois pages
├── outils.js       # Fonctions pures (validation du téléphone et calcul du total)
├── produits.js     # Logique du catalogue (fetch, filtres, tri, rendu DOM)
├── commande.js     # Logique de commande (localStorage, total en direct, WhatsApp)
├── produits.json   # Données du catalogue (10 produits)
├── images/         # Logo SVG, photo de la boutique (WebP) et photos produits
└── README.md       # Documentation du projet
```

## Ce qui est fait

### 1. Intégration HTML & Accessibilité
* **En-tête et pied de page communs** sur les trois pages, avec indication claire de la page active (`aria-current="page"`) et un `<title>` distinct par page.
* **Page d'accueil (`index.html`)** : présentation de la boulangerie, logo, photo optimisée (`boutique-800.webp` avec `width`/`height` et `alt`), horaires, lien d'appel direct (`tel:+2250707223344`) et accès au catalogue.
* **Catalogue (`produits.html`)** : formulaire de filtrage avec `<label>` associés, zone de statut `aria-live="polite"` et conteneur de grille vide (aucun produit écrit en dur).
* **Commande (`commande.html`)** : formulaire accessible (nom, téléphone, produit, quantité de 1 à 50, mode de récupération retrait/livraison), validation HTML native et zone de récapitulatif `aria-live="polite"`.

### 2. Design & Responsive (`style.css`)
* Respect de la palette et de la typographie de la maquette (`#FFF8EF`, `#3B2412`, `#8A4B12`, `#F2B33D`, `system-ui`).
* Largeur maximale centrée de `1100px`, boutons d'au moins `44px` de haut et affichage sans défilement horizontal dès `360px`.
* Grille responsive des produits : **1 colonne** sur téléphone, **2 colonnes** dès `600px`, **3 colonnes** dès `1000px` (`gap: 16px`).
* Focus clavier visible (`:focus-visible`) et mise en valeur des champs invalides (`[aria-invalid="true"]`).

### 3. Logique JavaScript
* **`outils.js`** :
  * `telValide(numero)` : valide un numéro ivoirien à 10 chiffres commençant par `01`, `05` ou `07` (espaces et préfixe `+225` acceptés).
  * `calculerTotal(prixUnitaire, quantite, livraison)` : calcule le montant total en ajoutant `500 FCFA` en cas de livraison.
* **`produits.js`** :
  * Chargement dynamique de `produits.json` via `fetch()` avec message d'attente et gestion d'erreur réseau.
  * Génération automatique des catégories et affichage des cartes avec `loading="lazy"`, `width="400"`, `height="300"` et `alt`.
  * Recherche insensible aux accents, majuscules et espaces, filtre par catégorie et tri par prix combinables en temps réel.
  * Mise à jour du compteur de résultats dans `#statut`.
* **`commande.js`** :
  * Restauration et sauvegarde du nom et du téléphone via `localStorage`.
  * Chargement des produits dans le `<select>` depuis `produits.json`.
  * Calcul du total en direct à chaque modification.
  * Validation du numéro à l'envoi (message explicatif, `aria-invalid="true"`, `.focus()` si invalide) et génération du récapitulatif avec lien **WhatsApp** (`https://wa.me/2250707223344?text=...`) encodé via `encodeURIComponent`.

### 4. Tests (`tests.html`)
* Exécution de **6 assertions `console.assert()`** couvrant `telValide` (numéro valide, avec `+225` et espaces, 9 chiffres, préfixe `08`) et `calculerTotal` (avec et sans livraison).

## Ce qui reste à vérifier avant le rendu final
* Remplacer les liens placeholders en haut de ce fichier par les vrais liens du dépôt GitHub et de GitHub Pages.
* Vérifier le fonctionnement complet de `fetch()` directement sur **GitHub Pages** (et non en `file://`).
* Tester le site en simulation mobile (`360px`) et réseau 3G dans Chrome DevTools, ainsi que sur téléphone réel.
