// Elementen van het chatvenster
const chatVak = document.querySelector("#chat");
const gesprekVak = document.querySelector("#gesprek");
const vraagVeld = document.querySelector("#vraag");
const verstuurKnop = document.querySelector("#verstuur");

let berichten = [];       // het geheugen van het gesprek
let gesprekLabel = null;  // waar gaat dit gesprek over?

// Een bericht onthouden en op de pagina zetten
function voegToe(rol, tekst) {
  berichten.push({ role: rol, content: tekst });
  const p = document.createElement("p");
  p.className = rol;
  p.textContent = tekst;
  gesprekVak.appendChild(p);
  gesprekVak.scrollTop = gesprekVak.scrollHeight;
}

// De chatbot begint een gesprek over het herkende voorwerp
function startGesprek(label) {
  if (label === gesprekLabel) return;   // zelfde voorwerp: het gesprek loopt door
  gesprekLabel = label;
  berichten = [];                       // nieuw voorwerp, nieuw gesprek
  gesprekVak.innerHTML = "";
  chatVak.hidden = false;               // het chatvenster komt in beeld
  voegToe("assistant", "Het onderwerp in beeld is zeker: " + label +
    ". Ik kan je hiermee helpen. Stel hieronder je vraag over dit onderwerp.");
}

// Een vraag versturen
verstuurKnop.addEventListener("click", () => {
  const tekst = vraagVeld.value.trim();
  if (tekst === "" || gesprekLabel === null) return;
  if (tekst.length > 500) {                                    // niet te lang
    alert("Je vraag is te lang. Gebruik maximaal 500 tekens.");
    return;
  }
  vraagVeld.value = "";
  stuurBericht(tekst);
});

// Extra: ook versturen met Enter
vraagVeld.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    verstuurKnop.click();
  }
});

async function stuurBericht(tekst) {
  voegToe("user", tekst);
  verstuurKnop.disabled = true;
  verstuurKnop.textContent = "Even denken...";   // gebruikerstest: laten zien dat de AI bezig is
  try {
    const antwoord = await fetch("chat.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: gesprekLabel, berichten: berichten })
    });
    if (!antwoord.ok) throw new Error("Geen AI");
    const data = await antwoord.json();
    voegToe("assistant", data.tekst);
  } catch (fout) {
    // Ollama werkt niet: de regelbot neemt het over
    voegToe("assistant", regelbot(tekst) + " (reserve-antwoord: de AI is nu niet bereikbaar)");
  }
  verstuurKnop.disabled = false;
  verstuurKnop.textContent = "Verstuur";
}
