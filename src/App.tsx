import { useState } from "react";
import type { LignePanier, Produit } from "./types";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles } from "./Panier";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier((courant) => ajouterAuPanier(courant, produit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;