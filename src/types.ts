export type Produit = {
  id: number;
  nom: string;
  prix: number;
  stock: number;
  categorie: string;
};
export type LignePanier = {
  produit: Produit;
  quantite: number;
};