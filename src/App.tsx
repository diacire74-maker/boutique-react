import { useState } from "react";
import type { LignePanier, Produit } from "./types";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./Panier";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier((courant) => ajouterAuPanier(courant, produit));
  }

  function retirer(idProduit: number): void {
    setPanier((courant) => retirerDuPanier(courant, idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;