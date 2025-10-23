"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const body = document.body;


nightColorBtn.addEventListener("click", () => {
    body.style = "background: #121212";
})

lightColorBtn.addEventListener("click", () => {
   body.style = "background: #FFFFFF"; 
})


// Skal lave en tredje knap, som er en anden farve end de to andre.
const blueColorBtn = document.getElementById("blueColorBtn");

blueColorBtn.addEventListener("click", () => {
    body.style = "background: #0000FF";
});
