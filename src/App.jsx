import './App.css';
import {soldTvs} from "./constants/Numberoftvs.js";
import {inventoryTVs} from "./constants/InventoryTvs.js";
import {tobesoldTvs} from "./constants/Tobesoldtvs.js";
import {bestsellerName} from "./constants/beststellerName.js";
import {bestsellerPrice} from "./constants/bestsellerPrice.js";

function App() {
  return (
      <>
          <h1>Begin hier met met maken van de applicatie!</h1>
          <h2 className="boxone">Aantal verkochte TV's: {soldTvs}</h2>
          <h2 className="boxtwo">Aantal ingekochte producten: {inventoryTVs} </h2>
          <h2 className="boxthree">Aantal te verkopen producten: {tobesoldTvs}</h2>

          <h3>{bestsellerName}</h3>
          <p>{bestsellerPrice}</p>
      </>
  )
}

export default App
