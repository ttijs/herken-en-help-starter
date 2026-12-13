// Elementen van de pagina ophalen
const tellerTekst = document.querySelector("#teller");
const knop = document.querySelector("#knop");
const reset = document.querySelector("#reset");   // extra

let aantal = 0;   // let, want de waarde verandert

// Geen haakjes achter tel: de functie start pas bij de klik
knop.addEventListener("click", tel);
reset.addEventListener("click", opnieuw);

function tel() {
  aantal = aantal + 1;
  tellerTekst.textContent = aantal;
  // Extra: rood vanaf 10 klikken
  if (aantal >= 10) {
    tellerTekst.style.color = "red";
  }
}

// Extra: teller weer op 0
function opnieuw() {
  aantal = 0;
  tellerTekst.textContent = aantal;
  tellerTekst.style.color = "";
}
