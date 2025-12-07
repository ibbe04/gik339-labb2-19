// --- UPPGIFT 4: HÄMTA ELEMENT ---

// "Jag hämtar checkboxen med getElementById eftersom den har ett unikt ID."
const checkbox = document.getElementById("divStyle");

// "Här använder jag getElementsByClassName för att hämta textfälten."
// "Det är viktigt att veta att detta ger mig en lista (en HTMLCollection), inte bara ett element."
const textfields = document.getElementsByClassName("textfield");

// "Knappen hämtar jag med getElementsByTagName. Eftersom det ger en lista tar jag index 0 för att få den första knappen."
const button = document.getElementsByTagName("button")[0];

// "Div-elementet hämtar jag med querySelector, vilket visar att jag kan använda CSS-selektorer."
const displayDiv = document.querySelector("#displayBox");


// --- UPPGIFT 5: FUNKTIONEN ---

// "Här har jag skapat funktionen handleInput som tar emot eventet 'e'."
function handleInput(e) {
    // "Jag loggar 'target' till konsolen för att se vilket element som triggade eventet."
    console.log("Event triggat av:", e.target);

    // "Jag sparar name-attributet i en variabel."
    const nameAttribute = e.target.name;

    // "Om fältet heter 'content' så skriver jag ut värdet direkt i div-elementet."
    if (nameAttribute === "content") {
        displayDiv.innerHTML = e.target.value;
    }
}


// --- UPPGIFT 6: KOPPLA EVENTLYSSNARE ---

// "Här kopplar jag en lyssnare till checkboxen som reagerar på 'change'."
checkbox.addEventListener("change", function() {
    // "När den ändras hämtar jag färgen från det första textfältet i min lista (index 0)."
    const colorValue = textfields[0].value;
    
    // "Sedan ändrar jag bakgrundsfärgen på diven till den valda färgen."
    displayDiv.style.backgroundColor = colorValue;
});

// "Eftersom 'textfields' är en lista måste jag göra en loop för att koppla lyssnare till varje fält."
for (let i = 0; i < textfields.length; i++) {
    // "Jag lyssnar på både 'input' och 'blur' och kör min funktion handleInput."
    textfields[i].addEventListener("input", handleInput);
    textfields[i].addEventListener("blur", handleInput);
}

// "Slutligen lyssnar jag på 'click' på knappen."
button.addEventListener("click", function() {
    // "Då tar jag bort hela elementet från DOM:en med .remove()."
    displayDiv.remove();
});