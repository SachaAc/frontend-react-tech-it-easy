// Opdracht 1c: Hoeveel tv's heeft Tech It Easy in totaal ingekocht? Schrijf een helperfunctie die dit berekent. ' +
// 'Log de uitkomst in de console.

import {inventory} from "./inventory.js";

export const inventoryTVs = inventory.reduce((sum, tv) => sum + tv.originalStock, 0);

console.log(inventoryTVs);