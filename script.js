// Elementen van de pagina ophalen
const labelTekst = document.querySelector("#label");
const startKnop = document.querySelector("#start");

let model;
let webcam;
let webcamAan = false;

// Het model laden zodra de pagina opent
async function laadModel() {
  labelTekst.textContent = "Model laden...";
  try {
    model = await tmImage.load("model/model.json", "model/metadata.json");
    labelTekst.textContent = "Klaar! Start de webcam.";
  } catch (fout) {
    labelTekst.textContent = "Model niet gevonden. Staan de drie bestanden direct in de map model?";
  }
}

laadModel();

// De webcam starten
startKnop.addEventListener("click", startWebcam);

async function startWebcam() {
  if (!model || webcamAan) return;          // model nog niet geladen, of webcam staat al aan
  webcamAan = true;
  webcam = new tmImage.Webcam(400, 400, true);
  await webcam.setup();                     // vraagt toestemming
  await webcam.play();
  const plek = document.querySelector("#webcam");
  plek.innerHTML = "";                      // oude webcam weghalen
  plek.appendChild(webcam.canvas);
  window.requestAnimationFrame(loop);
}

// Steeds opnieuw herkennen, net als draw() in p5.js
async function loop() {
  if (!webcamAan) return;
  webcam.update();
  const resultaten = await model.predict(webcam.canvas);
  kiesEnToon(resultaten);
  window.requestAnimationFrame(loop);
}

// Het beste resultaat kiezen en tonen
function kiesEnToon(resultaten) {
  let beste = resultaten[0];
  for (const r of resultaten) {
    if (r.probability > beste.probability) {
      beste = r;
    }
  }
  toonResultaat(beste.className, beste.probability);
}

// Het resultaat tonen, met twijfel
function toonResultaat(label, zekerheid) {
  if (zekerheid < 0.7) {
    labelTekst.textContent = "Ik weet het niet zeker";
  } else {
    const procent = Math.round(zekerheid * 100);
    labelTekst.textContent = label + " (" + procent + "%)";
  }
}
