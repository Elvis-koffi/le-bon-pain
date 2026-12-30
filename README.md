# Boulangerie Le Bon Pain

Site web vitrine et de commande réalisé dans le cadre de l'examen pratique front-end.

## Lien du site en ligne
* **GitHub Pages** : `https://Elvis-Koffi.github.io/le-bon-pain/`
* **Dépôt GitHub** : `https://github.com/Elvis-Koffi/le-bon-pain` 

## Ce qui est fait
* **Structure HTML complète** des trois pages :
  * `index.html` (accueil, logo, photo de la boutique optimisée en WebP, horaires, lien d'appel direct et accès au catalogue)
  * `produits.html` (structure de recherche, filtre par catégorie, tri par prix, zone `aria-live="polite"` et grille vide prête à recevoir les données)
  * `commande.html` (formulaire accessible avec labels, validation HTML native, mode de récupération retrait/livraison, total et zone de récapitulatif `aria-live="polite"`)
* **Feuille de style unique (`style.css`)** :
  * Charte graphique et typographie de la maquette (`#FFF8EF`, `#3B2412`, `#8A4B12`, `#F2B33D`, `system-ui`)
  * Mise en page responsive (grille de 1, 2 et 3 colonnes, largeur max `1100px`, compatible mobile `360px`)
  * Navigation clavier et focus visible (`:focus-visible`, `aria-current="page"`, `aria-invalid="true"`)

## Ce qui reste à faire (non terminé)
* **`outils.js`** : fonctions isolées de validation du numéro ivoirien (`telValide`) et de calcul du total (`calculerTotal`).
* **`tests.html`** : page de tests automatisés avec au moins 6 assertions `console.assert` (4 pour le téléphone, 2 pour le total).
* **`produits.js`** : chargement dynamique de `produits.json` via `fetch()`, gestion des états de chargement/erreur, recherche insensible aux accents/majuscules/espaces, filtres combinés et mise à jour du compteur.
* **`commande.js`** : persistance du nom et du téléphone avec `localStorage`, chargement des produits dans le `<select>`, calcul du total en direct, validation du numéro à l'envoi et génération du lien WhatsApp (`https://wa.me/2250707223344?text=...`).
* **Tests finaux sur GitHub Pages** (vérification du comportement en 3G et sur mobile réel).
