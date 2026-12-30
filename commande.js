const formCommande = document.querySelector("#form-commande");
const champNom = document.querySelector("#nom");
const champTel = document.querySelector("#tel");
const erreurTel = document.querySelector("#erreur-tel");
const selectProduit = document.querySelector("#produit");
const champQuantite = document.querySelector("#quantite");
const selectMode = document.querySelector("#mode");
const affichageTotal = document.querySelector("#total");
const zoneRecap = document.querySelector("#recapitulatif");

const NUMERO_BOULANGERIE = "2250707223344";

let listeProduits = [];

/**
 * Pré-remplit le nom et le téléphone s'ils existent dans localStorage.
 */
function restaurerInfosClient() {
  const nomSauve = localStorage.getItem("bonpain_nom");
  const telSauve = localStorage.getItem("bonpain_tel");

  if (nomSauve) {
    champNom.value = nomSauve;
  }
  if (telSauve) {
    champTel.value = telSauve;
  }
}

/**
 * Met à jour le total affiché en direct.
 */
function mettreAJourTotal() {
  const idChoisi = selectProduit.value;
  const produit = listeProduits.find((p) => String(p.id) === String(idChoisi));

  if (!produit) {
    affichageTotal.textContent = "0";
    return;
  }

  const quantite = Number(champQuantite.value) || 0;
  const estLivraison = selectMode.value === "livraison";
  const total = calculerTotal(produit.prix, quantite, estLivraison);

  affichageTotal.textContent = String(total);
}

/**
 * Charge les produits depuis produits.json dans le <select id="produit">.
 */
async function chargerProduitsCommande() {
  try {
    const reponse = await fetch("produits.json");
    if (!reponse.ok) {
      throw new Error("Erreur serveur");
    }

    listeProduits = await reponse.json();
    selectProduit.innerHTML = "";

    for (const produit of listeProduits) {
      const option = document.createElement("option");
      option.value = produit.id;
      option.textContent = `${produit.nom} (${produit.prix} FCFA)`;
      selectProduit.append(option);
    }

    mettreAJourTotal();
  } catch {
    selectProduit.innerHTML =
      '<option value="">Impossible de charger les produits</option>';
  }
}

// Mise à jour du total en direct
selectProduit.addEventListener("change", mettreAJourTotal);
champQuantite.addEventListener("input", mettreAJourTotal);
selectMode.addEventListener("change", mettreAJourTotal);

// Gestion de l'envoi du formulaire
formCommande.addEventListener("submit", (event) => {
  event.preventDefault();

  const nom = champNom.value.trim();
  const tel = champTel.value.trim();

  // Validation du numéro ivoirien via outils.js
  if (!telValide(tel)) {
    erreurTel.textContent =
      "Numéro invalide : entre 10 chiffres commençant par 01, 05 ou 07 (espaces et +225 acceptés).";
    champTel.setAttribute("aria-invalid", "true");
    champTel.focus();
    zoneRecap.innerHTML = "";
    return;
  }

  // Numéro valide : on nettoie l'erreur
  erreurTel.textContent = "";
  champTel.removeAttribute("aria-invalid");

  // Sauvegarde dans localStorage pour la prochaine visite
  localStorage.setItem("bonpain_nom", nom);
  localStorage.setItem("bonpain_tel", tel);

  const produit = listeProduits.find(
    (p) => String(p.id) === String(selectProduit.value)
  );
  if (!produit) {
    return;
  }

  const quantite = Number(champQuantite.value);
  const estLivraison = selectMode.value === "livraison";
  const modeTexte = estLivraison
    ? "Livraison (+500 FCFA)"
    : "Retrait à la boutique";
  const total = calculerTotal(produit.prix, quantite, estLivraison);

  // Préparation du message WhatsApp encodé
  const message =
    `Bonjour Le Bon Pain, je souhaite commander :\n` +
    `- Nom : ${nom}\n` +
    `- Téléphone : ${tel}\n` +
    `- Produit : ${produit.nom}\n` +
    `- Quantité : ${quantite}\n` +
    `- Mode : ${modeTexte}\n` +
    `- Total : ${total} FCFA`;

  const urlWhatsApp = `https://wa.me/${NUMERO_BOULANGERIE}?text=${encodeURIComponent(
    message
  )}`;

  // Affichage du récapitulatif et du lien WhatsApp
  zoneRecap.innerHTML = "";

  const carte = document.createElement("div");
  carte.className = "carte-recap";

  const titre = document.createElement("h2");
  titre.textContent = "Récapitulatif de votre commande";

  const details = document.createElement("p");
  details.textContent = `${quantite} × ${produit.nom} · ${modeTexte} · Total : ${total} FCFA`;

  const client = document.createElement("p");
  client.textContent = `Client : ${nom} (${tel})`;

  const lienWhatsApp = document.createElement("a");
  lienWhatsApp.href = urlWhatsApp;
  lienWhatsApp.target = "_blank";
  lienWhatsApp.rel = "noopener noreferrer";
  lienWhatsApp.className = "btn";
  lienWhatsApp.textContent = "Envoyer la commande sur WhatsApp";

  carte.append(titre, details, client, lienWhatsApp);
  zoneRecap.append(carte);
});

restaurerInfosClient();
chargerProduitsCommande();