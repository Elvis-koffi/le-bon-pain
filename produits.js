const champRecherche = document.querySelector("#recherche");
const selectCategorie = document.querySelector("#categorie");
const selectTri = document.querySelector("#tri");
const zoneStatut = document.querySelector("#statut");
const grilleProduits = document.querySelector("#grille-produits");

let tousLesProduits = [];

/**
 * Normalise un texte : enlève les espaces en trop, met en minuscules
 * et supprime les accents.
 */
function normaliser(texte) {
  return texte
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Remplit le <select id="categorie"> avec les catégories uniques du JSON.
 */
function remplirCategories(produits) {
  const categories = [...new Set(produits.map((p) => p.categorie))];

  for (const cat of categories) {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    selectCategorie.append(option);
  }
}

/**
 * Filtre, trie et affiche les produits selon l'état actuel des contrôles.
 */
function afficherProduits() {
  const recherche = normaliser(champRecherche.value);
  const categorieChoisie = selectCategorie.value;
  const triChoisi = selectTri.value;

  // 1. Filtrage combiné (recherche + catégorie)
  let resultats = tousLesProduits.filter((produit) => {
    const nomNormalise = normaliser(produit.nom);
    const correspondNom = nomNormalise.includes(recherche);
    const correspondCategorie =
      categorieChoisie === "" || produit.categorie === categorieChoisie;

    return correspondNom && correspondCategorie;
  });

  // 2. Tri par prix
  if (triChoisi === "croissant") {
    resultats.sort((a, b) => a.prix - b.prix);
  } else if (triChoisi === "decroissant") {
    resultats.sort((a, b) => b.prix - a.prix);
  }

  // 3. Mise à jour du message de statut (aria-live="polite")
  if (resultats.length === 0) {
    zoneStatut.textContent = "Aucun produit ne correspond à ta recherche.";
  } else if (resultats.length === 1) {
    zoneStatut.textContent = "1 produit trouvé.";
  } else {
    zoneStatut.textContent = `${resultats.length} produits trouvés.`;
  }

  // 4. Construction des cartes produits
  grilleProduits.innerHTML = "";

  for (const produit of resultats) {
    const carte = document.createElement("article");
    carte.className = "carte-produit";

    const img = document.createElement("img");
    img.src = produit.image;
    img.alt = produit.nom;
    img.width = 400;
    img.height = 300;
    img.loading = "lazy";

    const titre = document.createElement("h2");
    titre.className = "nom-produit";
    titre.textContent = produit.nom;

    const prix = document.createElement("p");
    prix.className = "prix-produit";
    prix.textContent = `${produit.prix} FCFA`;

    const categorie = document.createElement("p");
    categorie.className = "categorie-produit";
    categorie.textContent = produit.categorie;

    carte.append(img, titre, prix, categorie);
    grilleProduits.append(carte);
  }
}

/**
 * Charge les produits depuis produits.json avec gestion de l'attente et des erreurs.
 */
async function chargerProduits() {
  zoneStatut.textContent = "Chargement des produits…";

  try {
    const reponse = await fetch("produits.json");
    if (!reponse.ok) {
      throw new Error("Erreur serveur");
    }

    tousLesProduits = await reponse.json();
    remplirCategories(tousLesProduits);
    afficherProduits();
  } catch {
    zoneStatut.textContent =
      "Impossible de charger les produits pour le moment. Vérifie ta connexion et réessaie.";
  }
}

// Écouteurs en temps réel
champRecherche.addEventListener("input", afficherProduits);
selectCategorie.addEventListener("change", afficherProduits);
selectTri.addEventListener("change", afficherProduits);

chargerProduits();