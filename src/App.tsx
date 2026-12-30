import { useState } from "react";
import type { LignePanier, Produit } from "./types";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./Panier";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { BarreFiltres } from "./components/BarreFiltres.tsx";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier((courant) => ajouterAuPanier(courant, produit));
  }

  function retirer(idProduit: number): void {
    setPanier((courant) => retirerDuPanier(courant, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(evenement) => setRecherche(evenement.target.value)}
            />
            <select
              value={categorie}
              onChange={(evenement) => setCategorie(evenement.target.value)}
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;

  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");