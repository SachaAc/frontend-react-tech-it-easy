// Opdracht 2a: Maak een helperfunctie die een string genereert voor de naam van één tv en
// deze teruggeeft in het format [merk] [type] - [naam]
// zoals Philips 43PUS6504/12 - 4K TV of NIKKEI NH3216SMART - HD smart TV.

import {bestSellingTv, inventory} from "./inventory.js";

export const bestsellerName = `${bestSellingTv.brand} ${bestSellingTv.type} - ${bestSellingTv.name}`;

console.log(bestsellerName);