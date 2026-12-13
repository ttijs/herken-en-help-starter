# Uitwerkingen Module AI Developer – Herken & Help (voor docenten)

🔒 Alleen voor docenten. Elke uitwerking staat in een eigen branch van deze repo.

De branches bouwen op elkaar voort, in de volgorde waarin studenten werken.
Elke branch is dus de stand van het project **na** die opdracht. Met een vergelijking tussen twee opeenvolgende branches (op GitHub: *Compare*) zie je precies wat een opdracht toevoegt.

| # | Branch | Wat zit erin? |
|---|--------|---------------|
| 1 | `uitwerking/challenge-1` | `challenges/challenge-1.md`: onderzoeksnotities en uitleg (Teachable Machine, geen code) |
| 2 | `uitwerking/challenge-2` | `challenges/challenge-2.md`: tabel model A/B, uitleg bias (geen code) |
| 3 | `uitwerking/weekopdracht-1` | mappen `dataset/pmd`, `papier`, `restafval`, ingevuld `testrapport.md` (versie 1) |
| 4 | `uitwerking/js-oefeningen` | `js-oefeningen/oefening1-4`, inclusief de extra opdrachten |
| 5 | `uitwerking/challenge-3` | `index.html` + `script.js`: model laden, webcam, beste resultaat kiezen |
| 6 | `uitwerking/challenge-4` | `toonResultaat()` met twijfelgrens 0.7 + onderzoekstabel |
| 7 | `uitwerking/weekopdracht-2` | herkenpagina met upload, `style.css`, README, testrapport versie 2 |
| 8 | `uitwerking/challenge-5` | map `regelbot/` met 10 afvalregels + 3 vastloop-vragen |
| 9 | `uitwerking/challenge-6` | systeemprompt (4 onderdelen), testtabel, verbeterde prompt |
| 10 | `uitwerking/weekopdracht-3` | `regelbot.js`, `ai.php`, `chat.php`, `chat.js`, chatvenster, `chattest.md` |
| 11 | `uitwerking/challenge-7` | `aanvallen.md` + verbetering A (prompt), B (max. 500 tekens) en C (controle in `chat.php`) |
| 12 | `uitwerking/weekopdracht-4` | gebruikerstest met 2 verwerkte punten, Verantwoorde AI in README, reflectie (ABCD) |
| 13 | `uitwerking/eindopdracht-afvalcoach` | complete Afvalcoach + bonus `weetjes.txt`, README met installatie-instructies |

## Uitgangspunten

- **Zo dicht mogelijk bij de Notion-code.** De code is wat studenten zelf maken door de stappen te volgen, met zo min mogelijk extra's. Alle extra regels hebben commentaar.
- **Vaste versies van de bibliotheken** (`tfjs@1.3.1`, `teachablemachine/image@0.8.5`), zoals challenge 3 voorschrijft. De `index.html` op `main` gebruikt nog `@latest`.
- **Klassen:** `PMD`, `papier`, `restafval`, precies zo geschreven als in Teachable Machine (nodig voor `$klassen` in `chat.php`).
- **Ingevulde tabellen zijn voorbeelden.** Testrapport, chattest, aanvallen en gebruikerstest zijn ingevuld met realistische voorbeeldwaarden, niet met echte metingen.

## Wat je zelf nog toevoegt

- **Een getraind model.** In `model/` staat geen model. Train het in Teachable Machine met klassen `PMD`, `papier` en `restafval` en zet `model.json`, `metadata.json` en `weights.bin` in `model/`.
- **Foto's** in `dataset/` en `testset/`.
- **`gebruikerstest.docx`.** Het GLU-format was niet beschikbaar; `gebruikerstest.md` volgt dezelfde opbouw.

## Hoe is het getest?

De code is getest in Chromium, met de vaste bibliotheekversies, een klein testmodel (niet meegeleverd) en een nep-webcam:

- model laden, foutmelding als `model/` leeg is;
- webcam starten (een tweede klik geeft geen tweede webcambeeld), foto uploaden, twijfelmelding;
- chatvenster verschijnt alleen als het model zeker is, nieuw gesprek bij een ander voorwerp;
- `chat.php` met een nagebootste Ollama: label en hele gesprek komen aan, nep-rol `system` en verzonnen labels worden weggefilterd, maximaal 10 berichten;
- Ollama uit: de regelbot antwoordt met de melding "reserve-antwoord".

Niet getest: een echt llama3.2-model en de Docker-omgeving van school (onder andere `host.docker.internal` op Linux).
