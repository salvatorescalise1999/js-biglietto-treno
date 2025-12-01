// Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.

// Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:

// il prezzo del biglietto è definito in base ai km (0.21 € al km)
// va applicato uno sconto del 20% per i minorenni
// va applicato uno sconto del 40% per gli over 65.
// L'output del prezzo finale va messo fuori in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). Questo richiederà un minimo di ricerca.

// Output partite da semplice log, e poi se volete stampate in pagina come sapete fare.

// TIP:
// per controllare che la vostra logica sui prezzi funzioni correttamente, provate a verificare quanto segue:

// 100km, 10 anni => prezzo corretto:  €16.80
// 100km, 70 anni => prezzo corretto: €12.60

const chilometri = parseInt(prompt("Quanti chilometri vuoi percorrere?"));

console.log("I km che vuoi percorrere sono", chilometri, "e il valore inserito è di tipo", typeof(chilometri));

const anni = parseInt(prompt("Quanti anni hai?"));

console.log("calcolo il prezzo per gli utenti con età di", anni, "anni");

const sconto40 = 0.6;
const sconto20 = 0.8;
const prezzoAlKm = 0.21;

if (anni < 18) {
    console.log("Applicheremo uno sconto del 20% riguardanti i minorenni");
    const prezzo = (prezzoAlKm* chilometri) * sconto20;
    console.log("il prezzo del biglietto è di", prezzo.toFixed(2), "€");
} else if (anni >= 65) {
    console.log("Applicheremo uno sconto del 40% riguardanti gli over 65");
    const prezzo = (prezzoAlKm * chilometri) * sconto40;
    console.log("il prezzo del biglietto è di", prezzo.toFixed(2), "€");
} else {
    console.log("Non aderisci a nessuno sconto");
    const prezzo = prezzoAlKm * chilometri;
    console.log("il prezzo del biglietto è di", prezzo.toFixed(2), "€");
}




