import type { LignePanier, Produit } from "./types";

export function ajouterAuPanier(
  panier: LignePanier[],
  produit: Produit
): LignePanier[] {
  const existant = panier.find((ligne) => ligne.produit.id === produit.id);
  if (existant) {
    return panier.map((ligne) =>
      ligne.produit.id === produit.id
        ? { ...ligne, quantite: ligne.quantite + 1 }
        : ligne
    );
  }
  return [...panier, { produit, quantite: 1 }];
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce(
    (total, ligne) => total + ligne.produit.prix * ligne.quantite,
    0
  );
}
export function retirerDuPanier(
  panier: LignePanier[],
  idProduit: number
): LignePanier[] {
  return panier
    .map((ligne) =>
      ligne.produit.id === idProduit
        ? { ...ligne, quantite: ligne.quantite - 1 }
        : ligne
    )
    .filter((ligne) => ligne.quantite > 0);
}