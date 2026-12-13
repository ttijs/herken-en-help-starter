// De klassen van mijn onderwerp
const klassen = ["PMD", "papier", "restafval"];
const lijst = document.querySelector("#lijst");
const aantalTekst = document.querySelector("#aantal");   // extra

// Voor elke klasse een nieuw <li> maken en in de lijst zetten
for (const klasse of klassen) {
  const li = document.createElement("li");
  li.textContent = klasse;
  lijst.appendChild(li);
}

// Extra: het aantal klassen
aantalTekst.textContent = "Dat zijn " + klassen.length + " klassen.";
