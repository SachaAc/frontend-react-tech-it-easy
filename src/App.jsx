import './App.css';
import {soldTvs} from "./constants/Numberoftvs.js";
import {inventoryTVs} from "./constants/InventoryTvs.js";
import {tobesoldTvs} from "./constants/Tobesoldtvs.js";
import {bestsellerName} from "./constants/beststellerName.js";
import {bestsellerPrice} from "./constants/bestsellerPrice.js";
import {bestsellerScreen} from "./constants/bestsellerScreen.js";
import {bestSellingTv} from "./constants/inventory.js";
import check from './assets/check.png';
import minus from './assets/minus.png';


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

            <div className="wrapperbutton">
                <button onClick={() => console.log("Meest verkocht eerst")}>Meest verkocht eerst</button>
                <button onClick={() => console.log("Goedkoopste eerst")}>Goedkoopste eerst</button>
                <button onClick={() => console.log("Meest geschikt voor sport eerst")}>Meest geschikt voor sport eerst
                </button>
            </div>
        </>
    )
}

export default App
