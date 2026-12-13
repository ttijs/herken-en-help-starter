// Mijn 10 regels: een trefwoord en een vast antwoord
const regels = [
  { woord: "batterij", antwoord: "Batterijen lever je in bij een inzamelpunt, bijvoorbeeld in de supermarkt." },
  { woord: "pizzadoos", antwoord: "Schoon? Dan bij het oud papier. Zit er veel vet of kaas aan? Dan bij het restafval." },
  { woord: "fles", antwoord: "Een plastic fles hoort bij het PMD. Een glazen fles gaat in de glasbak." },
  { woord: "blik", antwoord: "Blikjes horen bij het PMD." },
  { woord: "pak", antwoord: "Melk- en sappakken horen bij het PMD." },
  { woord: "krant", antwoord: "Kranten en tijdschriften gaan bij het oud papier." },
  { woord: "karton", antwoord: "Karton gaat bij het oud papier. Maak dozen eerst plat." },
  { woord: "chipszak", antwoord: "Een chipszak hoort bij het PMD." },
  { woord: "luier", antwoord: "Luiers horen bij het restafval." },
  { woord: "kauwgom", antwoord: "Kauwgom hoort bij het restafval." }
];

const invoer = document.querySelector("#vraag");
const uitvoer = document.querySelector("#antwoord");
document.querySelector("#knop").addEventListener("click", beantwoord);

function beantwoord() {
  const vraag = invoer.value.toLowerCase();   // Batterij en batterij werken allebei
  let antwoord = "Sorry, dat weet ik niet.";  // standaard weet de bot het niet
  for (const regel of regels) {
    if (vraag.includes(regel.woord)) {        // staat het trefwoord in de vraag?
      antwoord = regel.antwoord;
    }
  }
  uitvoer.textContent = antwoord;
}
