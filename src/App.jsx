import './App.css';
import {soldTvs} from "./constants/Numberoftvs.js";
import {inventoryTVs} from "./constants/InventoryTvs.js";
import {tobesoldTvs} from "./constants/Tobesoldtvs.js";
import {bestsellerName} from "./constants/beststellerName.js";
import {bestsellerPrice} from "./constants/bestsellerPrice.js";
import {bestsellerScreen} from "./constants/bestsellerScreen.js";
import {bestSellingTv, inventory} from "./constants/inventory.js";
import check from './assets/check.png';
import minus from './assets/minus.png';
import {allTvs, tvNames} from "./constants/oefenbestand.js";
import {soldOut} from "./constants/oefenbestand.js";
import {tvType} from "./constants/oefenbestand.js";
import {sports} from "./constants/oefenbestand.js";
import {bigTV} from "./constants/oefenbestand.js";
import {ambi} from "./constants/oefenbestand.js";
import {tvBrands} from "./constants/oefenbestand.js";
import {allTvsOptions} from "./constants/oefenbestand.js";
import {tvIcons} from "./constants/oefenbestand.js";
import {mostSold} from "./constants/oefenbestand.js";
import {cheapest} from "./constants/oefenbestand.js";
import {bestSport} from "./constants/oefenbestand.js";


function App() {
    return (
        <>
            <h1 className="headerone">Tech it easy dashboard</h1>
            <h2 className="headerone">Verkoopoverzicht</h2>
            <div className="wrapperdashboard">
                <span className="boxone">Aantal verkochte TV's: <p className="number">{soldTvs}</p></span>
                <span className="boxtwo">Aantal ingekochte producten:  <p className="number">{inventoryTVs} </p></span>
                <span className="boxthree">Aantal te verkopen producten:  <p className="number">{tobesoldTvs}</p></span>
            </div>
            <div className="wrapperbox">
                <h2 className="headertwo">Best verkochte tv</h2>
                <div className="wrappertv">
                    <img src={bestSellingTv.sourceImg} alt="tv" className="tv"/>
                    <div className="boxfour">
                        <p className="bestsellername">{bestsellerName}</p>
                        <p className="bestsellerprice">{bestsellerPrice}</p>
                        <p className="bestsellerscreen">{bestsellerScreen}</p>
                        <div>
                            <img src={check} alt="check" className="smallimg"/> wifi
                            <img src={minus} alt="minus" className="smallimg"/> speech
                            <img src={check} alt="check" className="smallimg"/> hdr
                            <img src={check} alt="check" className="smallimg"/> bluetooth
                            <img src={minus} alt="minus" className="smallimg"/> ambilight
                        </div>
                    </div>
                </div>
            </div>
            <h2 className="headerthree">Alle tvs</h2>
            <div className="wrapperbutton">
                <button onClick={() => console.log("Meest verkocht eerst")}>Meest verkocht eerst</button>
                <button onClick={() => console.log("Goedkoopste eerst")}>Goedkoopste eerst</button>
                <button onClick={() => console.log("Meest geschikt voor sport eerst")}>Meest geschikt voor sport eerst
                </button>
            </div>

            <div className="wrapperbox">
                {inventory.map((invent) => (
                    <div key={invent.id} className="alltvs">
                        <img src={invent.sourceImg} className="tv"/>
                        <div className="boxfive">
                            <p className="details">{invent.brand} {invent.name}</p>
                            <p className="details">€{invent.price}</p>
                            <p className="details">Available Sizes: {invent.availableSizes.join(' inch | ')} inch</p>
                            <p className="details">{invent.options.map(opt => opt.name).join(" ")}</p>
                        </div>
                    </div>))}
            </div>
        </>
    )
}

export default App
