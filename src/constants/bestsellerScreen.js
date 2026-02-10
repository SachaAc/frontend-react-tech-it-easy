// Opdracht 2c: Maak een helperfunctie die een string genereert voor alle beschikbare schermgroottes van één tv.
//     De functie geeft dit terug in het format:
//     [schermgrootte] inches ([schermgrootte omgerekend]cm) | [schermgrootte] inches ([schermgrootte omgerekend]cm) etc.
//     Als een tv maar één schermgrootte heeft ([32]) wordt de output 32 inch (81 cm). Wanneer een tv vier schermgroottes
// heeft ([43, 50, 55, 58]) wordt de output 43 inch (109 cm) | 50 inch (127 cm) | 58 inch (147 cm). Rond altijd af op hele centimeters.
//     Test goed of dit werkt met verschillende tv's!

import {bestSellingTv, inventory} from "./inventory.js";


export const bestsellerScreen = bestSellingTv.availableSizes
    .map(size => {
        const centimeter = Math.round(size * 2.54);
        return `${size} inch (${centimeter} cm)`;
    })
    .join(' | ');

console.log(bestsellerScreen);