// Elementen van de pagina ophalen
const invoer = document.querySelector("#naam");
const knop = document.querySelector("#knop");
const uitvoer = document.querySelector("#uitvoer");

knop.addEventListener("click", groet);

function groet() {
  const naam = invoer.value.trim();   // trim() haalt spaties weg
  if (naam === "") {
    uitvoer.textContent = "Vul eerst je naam in.";
  } else {
    uitvoer.textContent = "Hoi " + naam + "! Welkom bij de Afvalcoach.";
  }
}

// Extra: ook groeten met Enter
invoer.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    groet();
  }
});
