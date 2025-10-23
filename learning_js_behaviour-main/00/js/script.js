"use strict";

// Enkelt kommentar i JS
document.write("Hello, World!");

/*
  Kommentar på flere linjer
  same 
  same
*/

alert("18+ content!");
// Det er en Alarm boks der popper op når man åbner siden

console.log("Dette er en besked i konsollen");
// Dette skriver en besked i konsollen


// Variabler
const pi = 3.14; // Konstant variabel



// Camelcase
let simonName = "Simon"; // String variabel
let MathildeName = "Mathilde"; // String variabel


let simonAge = 21; // Number variabel der kan ændres
let MathildeAge = 22; // Number variabel der kan ændres


console.log(`Jeg hedder ${simonName} og jeg er ${simonAge} år`);
console.log(`Jeg hedder ${MathildeName} og jeg er ${MathildeAge} år`);


simonAge++; // Øger Simons alder med 1
MathildeAge++; // Øger Mathildes alder med 1

console.log(`Nu er jeg ${simonAge} år gammel`);
console.log(`Nu er jeg ${MathildeAge} år gammel`);