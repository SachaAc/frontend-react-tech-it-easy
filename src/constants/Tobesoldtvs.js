// Opdracht 1e: Schrijf een helperfunctie die berekent hoeveel tv's er nog verkocht moeten worden. Geef de uitkomst in het rood weer op de pagina. ' +
// 'Tip: je kunt een helperfunctie gebruiken in een andere helperfunctie.

import {inventory} from "./inventory.js";
import {soldTvs} from "./Numberoftvs.js";
import {inventoryTVs} from "./InventoryTvs.js";

export const tobesoldTvs = inventoryTVs - soldTvs;

console.log(tobesoldTvs);