// Opdracht 1a: Gebruik een array-methode om een array te maken met
// daarin alle tv-type namen. Log de uitkomst in de console.

import {bestSellingTv, inventory} from "./inventory.js";
import {bestsellerPrice} from "./bestsellerPrice.js";
import {bestsellerScreen} from "./bestsellerScreen.js";
import {bestsellerName} from "./beststellerName.js";

export const tvNames = inventory.map((invent) => {
return invent.name
});

console.log(tvNames);

//     Opdracht 1b: Gebruik een array-methode om alle informatie te
//     verzamelen van de tv's die volledig uitverkocht zijn.
//     Log de uitkomst in de console.

export const soldOut = inventory.filter((invent) => {
    return invent.originalStock === invent.sold
});

console.log(soldOut);

// Opdracht 1c: Gebruik een array-methode om de informatie van het
// tv-type 'NH3216SMART' op te halen.

export const tvType = inventory.find((invent) => {
    if (invent.type === 'NH3216SMART') {
        return invent
    }
});

console.log(tvType);

// Opdracht 1d: Gebruik een array-methode om een lijst te maken van de
// merk- en tv-namen waarbij aangegeven wordt of deze geschikt zijn voor
// sport-kijkers (een verversingssnelheid van 100Hz of hoger).
// Doe dit in het format { name: 'Toshiba HD TV', suitable: false }.
// Log de uitkomst in de console.

export const sports = inventory.map((invent) => {
   if (invent.refreshRate >= 100) {
       return `name: ${invent.brand} ${invent.name} , suitable: true`
   }
   else {
       return `name: ${invent.brand} ${invent.name} , suitable: false`
   }
});

console.log(sports);

// Opdracht 1e (uitdaging): Gebruik array-methoden om alle informatie
// te verzamelen van de tv's die beschikbaar zijn in schermgroottes
// van 65 inch en groter.

export const bigTV = inventory.filter((invent) => {
    if (invent.availableSizes.some(size => size >= 65)) {
        return invent
    }
});

console.log(bigTV);


// Opdracht 1f (uitdaging): Gebruik array-methoden om alle informatie te
// verzamelen van de tv's die over ambilight beschikken.
// Log de uitkomst in de console.

export const ambi = inventory.filter((invent) =>
    (invent.options.some)(option =>
            option.name === 'ambiLight' && option.applicable === true)
);

console.log(ambi);

// Opdracht 2a: Gebruik een array-methode om alle tv merken
// (zoals Philips, NIKKEI, etc.) in een lijst op de pagina weer te geven.
// Dit geeft het personeel een duidelijk overzicht van wat zij verkopen.
// Dat er dubbele merknamen in komen, is niet erg.

export const tvBrands = inventory.map((invent) => {
    return invent.brand
});

console.log(tvBrands);

// Opdracht 2b: Gebruik een array-methode om alle tv's van Tech It Easy
// weer te geven in hetzelfde format als de best verkochte tv.
// Gebruik hiervoor ook de helperfuncties die je hebt gemaakt tijdens
// deel 1, maar sla de opties (zoals bluetooth, wifi, etc.) nog even over.

export const allTvs = inventory.map((invent) => {
    const allTvsName = `${invent.brand} ${invent.type} - ${invent.name}`;
    const allTvsPrice = `€${invent.price},-`;
    const allTvsScreen = invent.availableSizes
        .map(size => {
            const centimeter = Math.round(size * 2.54);
            return `${size} inch (${centimeter} cm)`;
        })
        .join(' | ');
    return `${allTvsName} ${allTvsPrice} ${allTvsScreen}`
});

console.log(allTvs);

// Opdracht 2c: Gebruik opnieuw een array-methode om voor iedere tv alle
// optie-namen (zonder iconen) weer te geven in een lijst.

export const allTvsOptions = inventory.map(invent =>
invent.options
    .filter(options => options.applicable === true)
    .map(options => options.name)
);

console.log(allTvsOptions);


// Opdracht 2d: Voeg nu de iconen toe door gebruik te maken van een beslisboom
// binnen de methode. Wanneer de waarde van de optie true is, willen we
// het check-icoon weergeven en wanneer de waarde van de optie false is,
// het minus-icoon.

export const tvIcons = inventory.map(invent =>
    invent.options.map(option => {
        return {
            name: option.name,
            icon: option.applicable ? './assets/check.png' : './assets/minus.png'
        };
    })
);

console.log(tvIcons);


// We kunnen de tv's helaas niet op de pagina laten sorteren door op
// de knoppen te klikken, daar hebben we namelijk State voor nodig.
// Daarom log je de gesorteerde tv's in de console.

// Opdracht 3a: Zorg ervoor dat wanneer een gebruiker op de
// 'Meest verkocht eerst'-knop klikt, de inventory-array wordt gesorteerd
// op aantal verkochte items van hoog naar laag. Log de uitkomst in de console.

export const mostSold = inventory.sort((a, b) => {
    return b.sold - a.sold
});

console.log(mostSold);

// Opdracht 3b: Zorg ervoor dat wanneer een gebruiker op de 'Goedkoopste
// eerst'-knop klikt, de inventory-array wordt gesorteerd op prijs van laag
// naar hoog. Log de uitkomst in de console.

export const cheapest = inventory.sort((a, b) => {
    return a.price - b.price
});

console.log(cheapest);


// Opdracht 3c: Zorg ervoor dat wanneer een gebruiker op 'Meest geschikt
// voor sport eerst'-knop klikt, de inventory -array wordt gesorteerd op
// verversingssnelheid van hoog naar laag. Log de uitkomst in de console.

export const bestSport = inventory.sort((a, b) => {
    return b.refreshRate - a.refreshRate
});

console.log(bestSport);