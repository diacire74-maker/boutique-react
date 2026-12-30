import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
const catalogue: never[] = [];

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />
    </>
  );
}

export default App;