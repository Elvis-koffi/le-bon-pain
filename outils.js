/**
 * Vérifie si un numéro de téléphone ivoirien est valide.
 * Accepte les espaces et le préfixe +225.
 * Doit comporter 10 chiffres commençant par 01, 05 ou 07.
 */
function telValide(numero) {
  if (typeof numero !== "string") {
    return false;
  }

  // Enlève tous les espaces
  let nettoye = numero.replace(/\s+/g, "");

  // Enlève le préfixe +225 s'il est présent au début
  if (nettoye.startsWith("+225")) {
    nettoye = nettoye.slice(4);
  }

  // Vérifie : commence par 01, 05 ou 07 suivi de 8 chiffres (10 au total)
  return /^(01|05|07)\d{8}$/.test(nettoye);
}

/**
 * Calcule le total d'une commande.
 * Ajoute 500 FCFA si la livraison est choisie.
 */
function calculerTotal(prixUnitaire, quantite, livraison) {
  const prix = Number(prixUnitaire) || 0;
  const qte = Number(quantite) || 0;
  const fraisLivraison = livraison ? 500 : 0;

  return prix * qte + fraisLivraison;
}