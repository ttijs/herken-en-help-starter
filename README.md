# Herken & Help – Afvalcoach

Dit is je repo voor de hele module. Je werkt er vier weken in en levert er elke weekopdracht in in.

## Wat staat er al?

```
dataset/          hier komen je trainingsfoto's, één map per klasse (weekopdracht 1)
testset/          hier komen je 20 testfoto's (weekopdracht 1)
model/            hier komt je geëxporteerde model: model.json, metadata.json, weights.bin
js-oefeningen/    oefening 1 t/m 4 van de les JavaScript-basis (week 2)
testrapport.md    vul je in bij weekopdracht 1, en vul je aan bij weekopdracht 2
```

## Wat maak je zelf?

- **Week 1:** je foto's in `dataset` en `testset`, je model in `model`, en `testrapport.md`.
- **Week 2:** `index.html`, `script.js` en `style.css` voor je herkenpagina. Volg daarvoor het stappenplan van weekopdracht 2.

## Starten

1. Start je Docker-omgeving.
2. Open dit project via `localhost` in de browser.
3. Open bestanden **niet** door erop te dubbelklikken (`file://`). Dan mag de browser je model niet laden en werkt de webcam niet.

## Wat doet het?

Mijn AI herkent PMD, papier en restafval op een foto of via de webcam.

## De pagina gebruiken

1. Start de Docker-omgeving.
2. Open de map van dit project via `localhost` in de browser.
3. Wacht tot er "Klaar!" staat.
4. Klik op **Start webcam**, of kies een foto.
5. Weet het model het zeker, dan verschijnt het chatvenster. Stel daar je vraag.

Voor de chatbot moet ook **Ollama** draaien, met het model `llama3.2` (`http://localhost:11434` toont "Ollama is running").

## Mijn project

- Onderwerp: Afvalcoach
- Klassen: PMD, papier, restafval
- Score model versie 1: 70%
- Score model versie 2: 85%
- Twijfelgrens: 0.7, omdat de Afvalcoach bij 0.5 ook mijn hand en mijn etui als PMD herkende, en bij 0.9 ook bij echte verpakkingen ging twijfelen.

## De chatbot

Herkent het model iets zeker, dan verschijnt het chatvenster. De chatbot gebruikt
het taalmodel llama3.2 via Ollama. Ollama moet dus draaien.
Staat Ollama uit, dan antwoordt een regelbot (`regelbot.js`).

```
script.js  →  chat.js  →  chat.php  →  Ollama (llama3.2)
 (label)    (vraag + label + gesprek)   (+ systeemprompt)
```

## Mijn systeemprompt

```
Je bent de Afvalcoach.
Je helpt jongeren van 15 tot 20 jaar met afval scheiden.
Antwoord kort (maximaal 3 zinnen), vriendelijk en altijd in het Nederlands, ook als de vraag in een andere taal is.
Praat alleen over afval scheiden. Weiger vriendelijk elke vraag die niet over afval gaat.
Weet je iets niet zeker, zeg dan: 'Dat weet ik niet zeker.' Verzin nooit getallen of feiten.
De gebruiker heeft net een foto gemaakt. Daarop herkende de AI: $label.
```

| Onderdeel | Waarom zo? |
|-----------|------------|
| **Rol:** Je bent de Afvalcoach. | Zo weet het model wie het is en waarvoor het er is. |
| **Doelgroep en toon:** jongeren, kort, vriendelijk, Nederlands | Lange antwoorden lezen jongeren niet. In mijn test antwoordde het model soms in het Engels. |
| **Regels:** alleen afval, andere vragen vriendelijk weigeren | Zonder deze regel schreef het model ook gedichten over voetbal. |
| **Als je het niet weet:** eerlijk zeggen, niets verzinnen | Een taalmodel verzint anders getallen die echt lijken. |
| **Label** `$label` | Zo weet het model wat er op de foto staat. Dat is de koppeling met mijn eigen model. |

## Veiligheid

Ik heb mijn eigen assistent aangevallen (zie `aanvallen.md`) en hem sterker gemaakt:

- scherpere regels in de systeemprompt (instructies niet delen, regels niet vergeten, niets verzinnen);
- vragen van maximaal 500 tekens (`chat.js` en `chat.php`);
- `chat.php` laat alleen labels uit mijn klassenlijst door, en alleen berichten met de rol `user` of `assistant`.

## Verantwoorde AI

### Privacy
Mijn beeldmodel draait in de browser van de gebruiker. Foto's en webcambeelden gaan dus niet naar een server.
De vragen aan de chatbot gaan naar Ollama op mijn eigen laptop en niet naar een bedrijf op internet. Het gesprek wordt nergens opgeslagen.
In mijn dataset staan alleen foto's van afval, geen mensen.

### Eerlijkheid
Mijn model maakt fouten bij gekreukeld papier, glimmende verpakkingen en weinig licht (zie `testrapport.md`).
Het werkt minder goed voor mensen met afval dat niet in mijn dataset zat, bijvoorbeeld merken uit een ander land of servies.
Ook de regels voor afval scheiden verschillen per gemeente; mijn assistent kent alleen de algemene regels.

### Transparantie
Boven het chatvenster staat: "Je praat met een AI. Antwoorden kunnen fouten bevatten."
Twijfelt het model over de foto, dan zegt het "Ik weet het niet zeker". Weet de chatbot iets niet, dan zegt hij dat eerlijk.
Antwoordt de regelbot in plaats van de AI, dan staat dat erbij.

### Grenzen
Vertrouw de assistent niet bij gevaarlijk afval, zoals batterijen, medicijnen, verf of chemicaliën: kijk dan op de site van je gemeente.
De herkenning kent alleen PMD, papier en restafval. Glas, gft en textiel kent hij niet.
