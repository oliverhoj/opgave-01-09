"use strict";

const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");

// gem de nuværende (default) styles så vi kan sætte dem tilbage senere
const computed = getComputedStyle(getWordElem);
const defaultFontSize = computed.fontSize;
const defaultFontFamily = computed.fontFamily;
const defaultColor = computed.color;

getZoomBtn.addEventListener("click", function() {

    if (this.textContent === "STORT BOOM!"){
        // nye styles når vi zoomer ind
        getWordElem.style.fontSize = "5rem";
        getWordElem.style.fontFamily = 'Arial';
        getWordElem.style.color = "#1e90ff"; // har valgt en blå farve
        this.textContent = "Zoom ud";
    }
    else {
        // sæt tilbage til gemte defaults
        getWordElem.style.fontSize = defaultFontSize;
        getWordElem.style.fontFamily = defaultFontFamily;
        getWordElem.style.color = "pink"; // tilbage til pink
        this.textContent = "STORT BOOM";
     }
});