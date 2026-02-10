// Opdracht 1a: Hoeveel tv's zijn er al verkocht? Schrijf een helperfunctie ' +
// 'die dit berekent. Log de uitkomst in de console.

import {inventory} from "./inventory.js";

export const soldTvs = inventory.reduce((sum, tv) => sum + tv.sold, 0);

console.log(soldTvs);
