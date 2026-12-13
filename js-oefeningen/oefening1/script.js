// Elementen van de pagina ophalen
const titel = document.querySelector("#titel");
const tekst = document.querySelector("#tekst");

// Tekst en kleur veranderen
titel.textContent = "Afvalcoach";
tekst.textContent = "Mijn AI herkent PMD, papier en restafval op een foto.";
titel.style.color = "teal";

// Extra: achtergrondkleur van de pagina
document.body.style.backgroundColor = "#eef7f5";
